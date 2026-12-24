import { definePlugin } from 'vite-plus/lint/plugins';
import { constantNaming } from './constant-naming.ts';
import { noComponentStyle } from './no-component-style.ts';
import { noDynamicMessageKey } from './no-dynamic-message-key.ts';
import { noPrimitiveWrapper } from './no-primitive-wrapper.ts';
import { noSwitch } from './no-switch.ts';
import { valibotNaming } from './valibot-naming.ts';
import { valibotTrim } from './valibot-trim.ts';

export default definePlugin({
  meta: { name: 'shiome' },
  rules: {
    'constant-naming': constantNaming,
    'no-component-style': noComponentStyle,
    'no-dynamic-message-key': noDynamicMessageKey,
    'no-primitive-wrapper': noPrimitiveWrapper,
    'no-switch': noSwitch,
    'valibot-naming': valibotNaming,
    'valibot-trim': valibotTrim,
  },
});
