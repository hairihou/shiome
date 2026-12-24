import { createMemo, createSignal, createStore, For, onCleanup, Show } from 'solid-js';
import { Button } from '../components/button.tsx';
import { FeedList, FeedRow } from '../components/feed-list.tsx';
import { Field } from '../components/field.tsx';
import styles from './opml-import.module.css';
import { type FeedCheckOutcome, requestFeedCheck } from './request-feed-check.ts';
import { parseSubscriptions, type Subscription } from './subscriptions.ts';

const CONCURRENT_CHECKS = 4;

type ImportedFeed = Subscription & { outcome: FeedCheckOutcome | 'waiting' | 'checking' };
type Phase = 'idle' | 'running' | 'done';

const failureLabels: Record<Exclude<FeedCheckOutcome['status'], 'ok' | 'httpError'>, string> = {
  unreachable: 'サイトに接続できません',
  timedOut: 'サイトの応答がありません',
  tooLarge: 'フィードが大きすぎます',
  notFeed: 'フィードとして読み取れません',
  invalidUrl: 'URLが正しくありません',
  checkFailed: '確認できませんでした。もう一度確認してください',
};

function describeOutcome(outcome: ImportedFeed['outcome']): string {
  if (outcome === 'waiting') return '';
  if (outcome === 'checking') return '確認中';
  if (outcome.status === 'ok') return `記事${outcome.articleCount}件`;
  if (outcome.status === 'httpError') {
    return `サイトがエラーを返しました（${outcome.httpStatus}）`;
  }
  return failureLabels[outcome.status];
}

const isFinished = (feed: ImportedFeed) => typeof feed.outcome === 'object';
const isFailed = (feed: ImportedFeed) =>
  typeof feed.outcome === 'object' && feed.outcome.status !== 'ok';

export function OpmlImport() {
  const [feeds, setFeeds] = createStore<ImportedFeed[]>([]);
  const [fileError, setFileError] = createSignal<string>();
  const [phase, setPhase] = createSignal<Phase>('idle');
  const [onlyFailed, setOnlyFailed] = createSignal(false);
  let run = new AbortController();
  onCleanup(() => run.abort());

  const finishedCount = createMemo(() => feeds.filter(isFinished).length);
  const failedCount = createMemo(() => feeds.filter(isFailed).length);
  const shownFeeds = createMemo(() => (onlyFailed() ? feeds.filter(isFailed) : [...feeds]));

  const summary = () => {
    if (feeds.length === 0) return '';
    if (phase() === 'idle') return `${feeds.length}件のフィードがあります`;
    if (phase() === 'running') return `${feeds.length}件のフィードを確認しています`;
    if (failedCount() === 0) return `${feeds.length}件すべて取得できました`;
    return `${feeds.length - failedCount()}件を取得できました。${failedCount()}件は取得できませんでした`;
  };

  const startNewRun = () => {
    run.abort();
    run = new AbortController();
    setOnlyFailed(false);
    return run.signal;
  };

  const openFile = async (file: File | undefined) => {
    const signal = startNewRun();
    setPhase('idle');
    setFileError(undefined);
    setFeeds(() => []);
    if (!file) return;
    try {
      const subscriptions = parseSubscriptions(await file.text());
      if (signal.aborted) return;
      setFeeds(() => subscriptions.map((feed) => ({ ...feed, outcome: 'waiting' as const })));
      if (subscriptions.length === 0) {
        setFileError('フィードが入っていません。別のファイルを選んでください');
      }
    } catch {
      if (!signal.aborted) {
        setFileError('OPMLとして読み取れません。書き出したファイルを選んでください');
      }
    }
  };

  const checkAll = async () => {
    const signal = startNewRun();
    const urls = feeds.map((feed) => feed.url);
    const setOutcome = (index: number, outcome: ImportedFeed['outcome']) =>
      setFeeds((draft) => {
        draft[index].outcome = outcome;
      });
    setFeeds((draft) => {
      for (const feed of draft) feed.outcome = 'waiting';
    });
    setPhase('running');

    const remaining = urls.entries();
    const checkRemaining = async () => {
      for (const [index, url] of remaining) {
        if (signal.aborted) return;
        setOutcome(index, 'checking');
        const outcome = await requestFeedCheck(url, signal);
        if (signal.aborted) return;
        setOutcome(index, outcome);
      }
    };
    await Promise.all(Array.from({ length: CONCURRENT_CHECKS }, checkRemaining));
    if (!signal.aborted) setPhase('done');
  };

  return (
    <section aria-labelledby="opml-import" class={styles.import}>
      <div class={styles.controls}>
        <h2 id="opml-import" class={styles.heading}>
          OPMLを取り込む
        </h2>
        <Field
          label="OPMLファイル"
          type="file"
          accept=".opml,.xml"
          error={fileError()}
          onChange={(event) => void openFile(event.currentTarget.files?.[0])}
        />
        <p role="status">{summary()}</p>
        <Show when={feeds.length > 0}>
          <progress
            class={styles.progress}
            aria-label="確認の進み具合"
            max={feeds.length}
            value={finishedCount()}
          />
          <div class={styles.actions}>
            <Button primary disabled={phase() === 'running'} onClick={() => void checkAll()}>
              取得できるか確認する
            </Button>
            <Show when={phase() === 'done' && failedCount() > 0}>
              <Button onClick={() => setOnlyFailed((only) => !only)}>
                {onlyFailed() ? 'すべて表示する' : '取得できないものだけ表示する'}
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
}
