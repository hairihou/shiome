import type { RouteDefinition } from '@solidjs/router';
import { OpmlImport } from '../import/opml-import.tsx';
import { Page } from '../components/page.tsx';

export const route = { info: { title: 'フィード' } } satisfies RouteDefinition;

export default function Feeds() {
  return (
    <Page heading="フィード">
      <OpmlImport />
    </Page>
  );
}
