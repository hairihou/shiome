import type { RouteDefinition } from '@solidjs/router';
import { Page } from '../components/page.tsx';

export const route = { info: { title: '記事' } } satisfies RouteDefinition;

export default function Articles() {
  return (
    <Page heading="記事">
      <p>
        記事はまだありません。<a href="/feeds">フィードを取り込む</a>
      </p>
    </Page>
  );
}
