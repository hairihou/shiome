/* @refresh reload */
import { render } from '@solidjs/web';
import '../styles/base.css';
import { Catalog } from './catalog.tsx';

const root = document.getElementById('root');

render(() => <Catalog />, root!);
