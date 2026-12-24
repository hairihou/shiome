import { createRouter, pendingLinks, useLocation, useRouteMatches } from '@solidjs/router';
import { fileRoutes } from '@solidjs/router/fs';
import type { JSX } from '@solidjs/web';
import { createEffect, Loading } from 'solid-js';
import { pageRoutes } from 'virtual:file-routes';
import styles from './app.module.css';
import { LinkGroup } from './components/link-group.tsx';
import { Logo } from './components/logo.tsx';

declare module '@solidjs/router' {
  interface RouteInfo {
    title?: string;
  }
}

const Router = createRouter({ routes: fileRoutes(pageRoutes), links: pendingLinks });

const NAVIGATION = [
  { href: '/', label: '記事' },
  { href: '/feeds', label: 'フィード' },
];

function Layout(props: { children?: JSX.Element }) {
  const location = useLocation();
  const matches = useRouteMatches();
  createEffect(
    () => matches().at(-1)?.route.info?.title,
    (title) => {
      document.title = title ? `${title} - shiome` : 'shiome';
    },
  );
  return (
    <>
      <header class={styles.header}>
        <a href="/">
          <Logo />
        </a>
        <LinkGroup label="メイン" items={NAVIGATION} currentHref={location.pathname} />
      </header>
      <Loading>{props.children}</Loading>
    </>
  );
}

function App() {
  return <Router>{(props) => <Layout>{props.children}</Layout>}</Router>;
}

export default App;
