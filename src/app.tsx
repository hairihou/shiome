import { createRouter, pendingLinks, useLocation, useRouteMatches } from '@solidjs/router';
import { fileRoutes } from '@solidjs/router/fs';
import type { JSX } from '@solidjs/web';
import { createEffect, Loading } from 'solid-js';
import { pageRoutes } from 'virtual:file-routes';
import styles from './app.module.css';
import { LinkGroup } from './components/link-group.tsx';
import { Logo } from './components/logo.tsx';
import { t, type TitleKey } from './i18n/translate.ts';

declare module '@solidjs/router' {
  interface RouteInfo {
    title?: TitleKey;
  }
}

const Router = createRouter({ routes: fileRoutes(pageRoutes), links: pendingLinks });

const navigation = [
  { href: '/', label: t('articles.title') },
  { href: '/feeds', label: t('feeds.title') },
];

function Layout(props: { children?: JSX.Element }) {
  const location = useLocation();
  const matches = useRouteMatches();
  createEffect(
    () => matches().at(-1)?.route.info?.title,
    (title) => {
      document.title = title ? `${t(title)} - shiome` : 'shiome';
    },
  );
  return (
    <>
      <header class={styles.header}>
        <a href="/">
          <Logo />
        </a>
        <LinkGroup
          label={t('navigation.label')}
          items={navigation}
          currentHref={location.pathname}
        />
      </header>
      <Loading>{props.children}</Loading>
    </>
  );
}

function App() {
  return <Router>{(props) => <Layout>{props.children}</Layout>}</Router>;
}

export default App;
