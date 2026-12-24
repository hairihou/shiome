import type { JSX } from '@solidjs/web';
import { createUniqueId, Show } from 'solid-js';
import styles from './article-list.module.css';

export function ArticleList(props: { children: JSX.Element }) {
  return <ul class={styles.list}>{props.children}</ul>;
}

export function ArticleRow(props: {
  href: string;
  title: string;
  language: string | undefined;
  feedTitle: string;
  publishedAt: string;
  publishedLabel: string;
  unread: boolean;
  current: boolean;
}) {
  return (
    <li>
      <a
        href={props.href}
        class={[styles.row, { [styles.unread]: props.unread }]}
        aria-current={props.current ? 'true' : undefined}
      >
        <span class={styles.title}>
          <Show when={props.unread}>
            <span class={styles.unreadLabel}>未読</span>
          </Show>
          <span lang={props.language}>{props.title}</span>
        </span>
        <span class={styles.source}>
          <span lang={props.language}>{props.feedTitle}</span>
          <time class={styles.time} datetime={props.publishedAt}>
            {props.publishedLabel}
          </time>
        </span>
      </a>
    </li>
  );
}

export function EarlierArticles(props: { children: JSX.Element }) {
  const headingId = createUniqueId();
  return (
    <section class={styles.earlier} aria-labelledby={headingId}>
      <svg class={styles.edge} viewBox="0 0 700 28" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 18C70 22 110 7 190 8C270 9 300 23 390 19C470 15 500 3 580 6C630 8 660 14 700 11V0H0Z" />
      </svg>
      <h2 id={headingId} class={styles.boundary}>
        前回はここまで
      </h2>
      <ArticleList>{props.children}</ArticleList>
    </section>
  );
}
