import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { valibotTrim } from './valibot-trim.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const namespace = (schema: string): string => `import * as v from 'valibot'; ${schema};`;
const errors = [{ messageId: 'missingTrim' }];

new RuleTester().run('valibot-trim', valibotTrim, {
  valid: [
    namespace('v.pipe(v.string(), v.trim())'),
    namespace('v.object({ url: v.pipe(v.string(), v.trim(), v.url()) })'),
    namespace('v.number()'),
    "import { pipe, string, trim } from 'valibot'; pipe(string(), trim());",
    "import * as v from 'other'; v.string();",
  ],
  invalid: [
    { code: namespace('v.string()'), errors },
    { code: namespace('v.nullable(v.string())'), errors },
    { code: namespace('v.pipe(v.string(), v.url(), v.trim())'), errors },
    { code: namespace('v.pipe(v.string())'), errors },
    { code: "import { string as text } from 'valibot'; text();", errors },
  ],
});
