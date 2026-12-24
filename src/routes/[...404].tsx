import type { RouteDefinition } from '@solidjs/router';
import { Page } from '../components/page.tsx';

export const route = { info: { title: 'ページがありません' } } satisfies RouteDefinition;

export default function NotFound() {
  return (
    <Page heading="ページがありません">
      <p>
        <a href="/">記事の一覧を開く</a>
      </p>
    </Page>
  );
}
