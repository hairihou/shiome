import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { valibotNaming } from './valibot-naming.ts';

RuleTester.describe = describe;
RuleTester.it = it;

new RuleTester({ languageOptions: { parserOptions: { lang: 'ts' } } }).run(
  'valibot-naming',
  valibotNaming,
  {
    valid: [
      'const UrlSchema = v.string();',
      'const result = v.safeParse(UrlSchema, url);',
      'type UrlInput = v.InferInput<typeof UrlSchema>;',
      'type UrlData = v.InferOutput<typeof UrlSchema>;',
    ],
    invalid: [
      { code: 'const Url = v.string();', errors: [{ messageId: 'schema' }] },
      { code: 'const urlSchema = v.string();', errors: [{ messageId: 'schema' }] },
      { code: 'type Url = v.InferOutput<typeof UrlSchema>;', errors: [{ messageId: 'type' }] },
    ],
  },
);
