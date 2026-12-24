import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { noPrimitiveWrapper } from './no-primitive-wrapper.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const errors = [{ messageId: 'wrapper' }];

new RuleTester().run('no-primitive-wrapper', noPrimitiveWrapper, {
  valid: ['Number.parseFloat(text);', 'count.toString();'],
  invalid: [
    { code: 'Number(text);', errors },
    { code: 'new String(text);', errors },
    { code: 'texts.map(Number);', errors },
  ],
});
