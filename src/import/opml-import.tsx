import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, createStore, For, onCleanup, Show } from 'solid-js';
import { Button } from '../components/button.tsx';
import { FeedList, FeedRow } from '../components/feed-list.tsx';
import { Field } from '../components/field.tsx';
import { t } from '../i18n/translate.ts';
import styles from './opml-import.module.css';
import { type FeedCheckOutcome, requestFeedCheck } from './request-feed-check.ts';
import { parseSubscriptions, type Subscription } from './subscriptions.ts';

const concurrentChecks = 4;

type ImportedFeed = Subscription & { outcome: FeedCheckOutcome | 'waiting' | 'checking' };
type Phase = 'idle' | 'running' | 'done';

const failureLabels: Record<Exclude<FeedCheckOutcome['status'], 'ok' | 'httpError'>, string> = {
  unreachable: t('outcome.unreachable'),
  timedOut: t('outcome.timedOut'),
  tooLarge: t('outcome.tooLarge'),
  notFeed: t('outcome.notFeed'),
  invalidUrl: t('outcome.invalidUrl'),
  checkFailed: t('outcome.checkFailed'),
};

const describeOutcome = (outcome: ImportedFeed['outcome']): string => {
  if (outcome === 'waiting') {
    return '';
  }
  if (outcome === 'checking') {
    return t('outcome.checking');
  }
  if (outcome.status === 'ok') {
    return t('outcome.ok', outcome.articleCount);
  }
  if (outcome.status === 'httpError') {
    return t('outcome.httpError', outcome.httpStatus);
  }
  return failureLabels[outcome.status];
};

const isFinished = (feed: ImportedFeed): boolean => typeof feed.outcome === 'object';
const isFailed = (feed: ImportedFeed): boolean =>
  typeof feed.outcome === 'object' && feed.outcome.status !== 'ok';

export const OpmlImport = (): JSX.Element => {
  const [feeds, setFeeds] = createStore<ImportedFeed[]>([]);
  const [fileError, setFileError] = createSignal<string>();
  const [phase, setPhase] = createSignal<Phase>('idle');
  const [onlyFailed, setOnlyFailed] = createSignal(false);
  let run = new AbortController();
  onCleanup(() => run.abort());

  const finishedCount = createMemo(() => feeds.filter(isFinished).length);
  const failedCount = createMemo(() => feeds.filter(isFailed).length);
  const shownFeeds = createMemo(() => (onlyFailed() ? feeds.filter(isFailed) : [...feeds]));

  const summary = (): string => {
    if (feeds.length === 0) {
      return '';
    }
    if (phase() === 'idle') {
      return t('import.found', feeds.length);
    }
    if (phase() === 'running') {
      return t('import.checking', feeds.length);
    }
    if (failedCount() === 0) {
      return t('import.allFetched', feeds.length);
    }
    return t('import.someFailed', feeds.length - failedCount(), failedCount());
  };

  const startNewRun = (): AbortSignal => {
    run.abort();
    run = new AbortController();
    setOnlyFailed(false);
    return run.signal;
  };

  const openFile = async (file: File | undefined): Promise<void> => {
    const signal = startNewRun();
    setPhase('idle');
    setFileError(undefined);
    setFeeds(() => []);
    if (!file) {
      return;
    }
    try {
      const subscriptions = parseSubscriptions(await file.text());
      if (signal.aborted) {
        return;
      }
      setFeeds(() => subscriptions.map((feed) => ({ ...feed, outcome: 'waiting' as const })));
      if (subscriptions.length === 0) {
        setFileError(t('import.noFeeds'));
      }
    } catch {
      if (!signal.aborted) {
        setFileError(t('import.notOpml'));
      }
    }
  };

  const checkAll = async (): Promise<void> => {
    const signal = startNewRun();
    const urls = feeds.map((feed) => feed.url);
    const setOutcome = (index: number, outcome: ImportedFeed['outcome']): void => {
      setFeeds((draft) => {
        draft[index].outcome = outcome;
      });
    };
    setFeeds((draft) => {
      for (const feed of draft) {
        feed.outcome = 'waiting';
      }
    });
    setPhase('running');

    const remaining = urls.entries();
    const checkRemaining = async (): Promise<void> => {
      const next = remaining.next();
      if (next.done || signal.aborted) {
        return;
      }
      const [index, url] = next.value;
      setOutcome(index, 'checking');
      const outcome = await requestFeedCheck(url, signal);
      if (signal.aborted) {
        return;
      }
      setOutcome(index, outcome);
      await checkRemaining();
    };
    await Promise.all(Array.from({ length: concurrentChecks }, checkRemaining));
    if (!signal.aborted) {
      setPhase('done');
    }
  };

  return (
    <section aria-labelledby="opml-import" class={styles.import}>
      <div class={styles.controls}>
        <h2 id="opml-import" class={styles.heading}>
          {t('import.heading')}
        </h2>
        <Field
          label={t('import.file')}
          type="file"
          accept=".opml,.xml"
          error={fileError()}
          onChange={(event) => void openFile(event.currentTarget.files?.[0])}
        />
        <output>{summary()}</output>
        <Show when={feeds.length > 0}>
          <progress
            class={styles.progress}
            aria-label={t('import.progress')}
            max={feeds.length}
            value={finishedCount()}
          />
          <div class={styles.actions}>
            <Button primary disabled={phase() === 'running'} onClick={() => void checkAll()}>
              {t('import.check')}
            </Button>
            <Show when={phase() === 'done' && failedCount() > 0}>
              <Button onClick={() => setOnlyFailed((only) => !only)}>
                {onlyFailed() ? t('import.showAll') : t('import.showFailed')}
              </Button>
            </Show>
          </div>
        </Show>
      </div>
      <Show when={feeds.length > 0}>
        <div class={styles.feeds}>
          <FeedList>
            <For each={shownFeeds()}>
              {(feed) => (
                <FeedRow
                  title={feed.title}
                  url={feed.url}
                  folders={feed.folders}
                  status={describeOutcome(feed.outcome)}
                  failed={isFailed(feed)}
                />
              )}
            </For>
          </FeedList>
        </div>
      </Show>
    </section>
  );
};
