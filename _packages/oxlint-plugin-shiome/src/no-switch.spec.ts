import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { noSwitch } from './no-switch.ts';

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester().run('no-switch', noSwitch, {
  valid: ["const label = { a: 'A', b: 'B' }[key];"],
  invalid: [
    { code: 'switch (key) { case 1: break; }', errors: [{ messageId: 'switchStatement' }] },
  ],
});
