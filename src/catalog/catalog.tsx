import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { ArticleList, ArticleRow, EarlierArticles } from '../components/article-list.tsx';
import { ArticlePreview } from '../components/article-preview.tsx';
import { Button, ExternalLink } from '../components/button.tsx';
import { FeedList, FeedRow } from '../components/feed-list.tsx';
import { Field } from '../components/field.tsx';
import { LinkGroup } from '../components/link-group.tsx';
import { Logo } from '../components/logo.tsx';
import styles from './catalog.module.css';

const colors = [
  'background',
  'text',
  'text-muted',
  'primary',
  'on-primary',
  'selected',
  'seen-background',
  'control-border',
  'error',
  'logo-accent',
];

const fontSizes = ['title', 'heading', 'item', 'body', 'control', 'note'];

const typeSamples = [
  { language: 'en', text: 'Reading the tide line' },
  { language: 'ja', text: '2026年の潮目をRSSで読む' },
];

const longTitle =
  '一つの見出しがとても長く、スマートフォンの幅では何行にもわたって折り返される場合に、一覧の並びと時刻の位置がどのように見えるのかを確かめるための記事';

const Section = (props: { heading: string; children: JSX.Element }): JSX.Element => {
  return (
    <section class={styles.section}>
      <h2 class={styles.heading}>{props.heading}</h2>
      {props.children}
    </section>
  );
};

const Specimens = (): JSX.Element => {
  return (
    <div class={styles.catalog}>
      <Section heading="Logo">
        <div>
          <Logo />
        </div>
      </Section>
      <Section heading="Color">
        <ul role="list" class={styles.swatches}>
          <For each={colors}>
            {(name) => (
              <li>
                <div class={styles.swatch} style={{ background: `var(--color-${name})` }} />
                {name}
              </li>
            )}
          </For>
        </ul>
      </Section>
      <Section heading="Type">
        <For each={typeSamples}>
          {(sample) => (
            <div lang={sample.language}>
              <For each={fontSizes}>
                {(name) => (
                  <p style={{ 'font-size': `var(--font-size-${name})` }}>
                    {sample.text} {name}
                  </p>
                )}
              </For>
            </div>
          )}
        </For>
      </Section>
      <Section heading="Button">
        <div class={styles.row}>
          <Button primary>取り込む</Button>
          <Button>既読にする</Button>
          <ExternalLink href="https://example.com/">続きを読む</ExternalLink>
        </div>
        <div class={styles.row}>
          <Button primary disabled>
            取り込む
          </Button>
          <Button disabled>既読にする</Button>
        </div>
      </Section>
      <Section heading="LinkGroup">
        <LinkGroup
          label="記事の絞り込み"
          items={[
            { href: '#all', label: 'すべて' },
            { href: '#unread', label: '未読' },
          ]}
          currentHref="#all"
        />
      </Section>
      <Section heading="Field">
        <div class={styles.fields}>
          <Field label="フィードのURL" type="url" error={undefined} />
          <Field
            label="フィードのURL"
            type="url"
            value="example"
            error="https:// から始まるURLを入力してください"
          />
          <Field label="OPMLファイル" type="file" accept=".opml,.xml" error={undefined} />
        </div>
      </Section>
      <Section heading="ArticleList">
        <div class={styles.wide}>
          <ArticleList>
            <ArticleRow
              href="#new-unread"
              title="コンテナクエリだけで組む記事カード"
              language="ja"
              feedTitle="週刊CSS"
              publishedAt="2026-12-24T14:40:00+09:00"
              publishedLabel="14:40"
              unread
              current={false}
            />
            <ArticleRow
              href="#new-current"
              title={longTitle}
              language="ja"
              feedTitle="活字と画面"
              publishedAt="2026-12-24T13:55:00+09:00"
              publishedLabel="13:55"
              unread
              current
            />
            <ArticleRow
              href="#new-read"
              title="冬型の気圧配置が続く週の海面水温"
              language="ja"
              feedTitle="北の気象ノート"
              publishedAt="2026-12-24T11:20:00+09:00"
              publishedLabel="11:20"
              unread={false}
              current={false}
            />
          </ArticleList>
          <EarlierArticles>
            <ArticleRow
              href="#earlier-unread"
              title="定期実行の処理を冪等にする"
              language="ja"
              feedTitle="港の開発日誌"
              publishedAt="2026-12-23T09:30:00+09:00"
              publishedLabel="昨日 9:30"
              unread
              current={false}
            />
            <ArticleRow
              href="#earlier-read"
              title="A personal site that has run on one server for twenty years"
              language="en"
              feedTitle="Small Web Digest"
              publishedAt="2026-12-23T08:15:00+09:00"
              publishedLabel="昨日 8:15"
              unread={false}
              current={false}
            />
            <ArticleRow
              href="#earlier-current"
              title="潮目の位置を衛星画像から読む"
              language="ja"
              feedTitle="北の気象ノート"
              publishedAt="2026-12-23T07:10:00+09:00"
              publishedLabel="昨日 7:10"
              unread={false}
              current
            />
          </EarlierArticles>
        </div>
      </Section>
      <Section heading="ArticlePreview">
        <ArticlePreview
          title="本文の行間を1.7より広げると読みやすくなるのか"
          language="ja"
          feedTitle="活字と画面"
          publishedAt="2026-12-24T13:55:00+09:00"
          publishedLabel="12月24日 13:55"
          excerpt="行間の目安としてよく挙げられる1.7は、1行が35字前後のときの値です。同じ文章を行間1.5、1.7、2.0の3通りで組み、12人に読んでもらいました。"
          originalUrl="https://example.com/"
          actions={<Button>未読に戻す</Button>}
        />
      </Section>
      <Section heading="FeedList">
        <div class={styles.wide}>
          <FeedList>
            <FeedRow
              title="週刊CSS"
              url="https://css.example/feed"
              folders={['開発', 'デザイン']}
              status="記事20件"
              failed={false}
            />
            <FeedRow
              title="港の開発日誌"
              url="https://port.example/a/very/long/path/that/keeps/going/until/it/wraps/onto/the/next/line/rss.xml"
              folders={[]}
              status="サイトがエラーを返しました（404）"
              failed
            />
          </FeedList>
        </div>
      </Section>
    </div>
  );
};

export const Catalog = (): JSX.Element => {
  return (
    <main class={styles.themes}>
      <div class={styles.light}>
        <Specimens />
      </div>
      <div class={styles.dark}>
        <Specimens />
      </div>
    </main>
  );
};
