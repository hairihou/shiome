/* @refresh reload */
import { render } from '@solidjs/web';
import '../ui/base.css';
import { Catalog } from './Catalog.tsx';

const root = document.getElementById('root');

render(() => <Catalog />, root!);
