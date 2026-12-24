/* @refresh reload */
import { render } from '@solidjs/web';
import './styles/base.css';
import { App } from './app.tsx';
import { locale } from './i18n/translate.ts';

document.documentElement.lang = locale;

const root = document.getElementById('root');
if (!root) {
  throw new Error('The page has no #root element');
}

render(() => <App />, root);
