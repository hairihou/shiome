import type { RouteDefinition } from '@solidjs/router';
import type { JSX } from '@solidjs/web';
import { Page } from '../components/page.tsx';
import { t } from '../i18n/translate.ts';
import { OpmlImport } from '../import/opml-import.tsx';

export const route = { info: { title: t('feeds.title') } } satisfies RouteDefinition;

export default function Feeds(): JSX.Element {
  return (
    <Page heading={t('feeds.title')}>
      <OpmlImport />
    </Page>
  );
}
