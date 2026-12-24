import type { RouteDefinition } from '@solidjs/router';
import { Page } from '../components/page.tsx';
import { t } from '../i18n/translate.ts';

export const route = { info: { title: t('notFound.title') } } satisfies RouteDefinition;

export default function NotFound() {
  return (
    <Page heading={t('notFound.title')}>
      <p>
        <a href="/">{t('notFound.openArticles')}</a>
      </p>
    </Page>
  );
}
