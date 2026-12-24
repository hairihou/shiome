import { definePlugin } from 'vite-plus/lint/plugins';
import { constantNaming } from './constant-naming.ts';
import { noComponentStyle } from './no-component-style.ts';
import { noSwitch } from './no-switch.ts';
import { valibotNaming } from './valibot-naming.ts';
import { valibotTrim } from './valibot-trim.ts';

export default definePlugin({
  meta: { name: 'shiome' },
  rules: {
    'constant-naming': constantNaming,
    'no-component-style': noComponentStyle,
    'no-switch': noSwitch,
    'valibot-naming': valibotNaming,
    'valibot-trim': valibotTrim,
  },
});
