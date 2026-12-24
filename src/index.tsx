/* @refresh reload */
import { render } from '@solidjs/web';
import './ui/base.css';
import App from './app.tsx';

const root = document.getElementById('root');

render(() => <App />, root!);
