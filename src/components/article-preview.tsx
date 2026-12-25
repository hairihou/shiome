import type { JSX } from '@solidjs/web';
import { t } from '../i18n/translate.ts';
import styles from './article-preview.module.css';
import { ExternalLink } from './button.tsx';

export const ArticlePreview = (props: {
  title: string;
  language: string | undefined;
  feedTitle: string;
  publishedAt: string;
  publishedLabel: string;
  excerpt: string;
  originalUrl: string;
  actions: JSX.Element;
}): JSX.Element => {
  return (
    <article class={styles.preview}>
      <h1 class={styles.title} lang={props.language}>
        {props.title}
      </h1>
      <p class={styles.source}>
        <span lang={props.language}>{props.feedTitle}</span>
        {t('preview.separator')}
        <time datetime={props.publishedAt}>{props.publishedLabel}</time>
      </p>
      <p class={styles.excerpt} lang={props.language}>
        {props.excerpt}
      </p>
      <div class={styles.actions}>
        <ExternalLink primary href={props.originalUrl}>
          {t('preview.openOriginal')}
        </ExternalLink>
        {props.actions}
      </div>
    </article>
  );
};
