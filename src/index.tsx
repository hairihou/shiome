/* @refresh reload */
import { render } from '@solidjs/web';
import './styles/base.css';
import App from './app.tsx';
import { locale } from './i18n/translate.ts';

document.documentElement.lang = locale;

const root = document.getElementById('root');

render(() => <App />, root!);
