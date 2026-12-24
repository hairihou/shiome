import type { JSX } from '@solidjs/web';
import styles from './article-preview.module.css';
import { ExternalLink } from './button.tsx';

export function ArticlePreview(props: {
  title: string;
  language: string | undefined;
  feedTitle: string;
  publishedAt: string;
  publishedLabel: string;
  excerpt: string;
  originalUrl: string;
  actions: JSX.Element;
}) {
  return (
    <article class={styles.preview}>
      <h1 class={styles.title} lang={props.language}>
        {props.title}
      </h1>
      <p class={styles.source}>
        <span lang={props.language}>{props.feedTitle}</span>、
        <time datetime={props.publishedAt}>{props.publishedLabel}</time>
      </p>
      <p lang={props.language}>{props.excerpt}</p>
      <div class={styles.actions}>
        <ExternalLink primary href={props.originalUrl}>
          続きを読む
        </ExternalLink>
        {props.actions}
      </div>
    </article>
  );
}
