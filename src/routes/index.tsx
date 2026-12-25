import { richText } from '@solid-primitives/i18n';
import type { RouteDefinition } from '@solidjs/router';
import type { JSX } from '@solidjs/web';
import { Page } from '../components/page.tsx';
import { t } from '../i18n/translate.ts';

export const route = { info: { title: t('articles.title') } } satisfies RouteDefinition;

export default function Articles(): JSX.Element {
  return (
    <Page heading={t('articles.title')}>
      <p>{richText(t('articles.empty'), { feeds: (label) => <a href="/feeds">{label}</a> })}</p>
    </Page>
  );
}
