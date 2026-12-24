/* @refresh reload */
import { render } from '@solidjs/web';
import './ui/base.css';
import App from './App.tsx';

const root = document.getElementById('root');

render(() => <App />, root!);
