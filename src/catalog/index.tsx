/* @refresh reload */
import { render } from '@solidjs/web';
import '../styles/base.css';
import { Catalog } from './catalog.tsx';

const root = document.getElementById('root');
if (!root) {
  throw new Error('The page has no #root element');
}

render(() => <Catalog />, root);
