import { definePlugin } from 'vite-plus/lint/plugins';
import { noComponentStyle } from './no-component-style.ts';
import { valibotTrim } from './valibot-trim.ts';

export default definePlugin({
  meta: { name: 'shiome' },
  rules: {
    'no-component-style': noComponentStyle,
    'valibot-trim': valibotTrim,
  },
});
