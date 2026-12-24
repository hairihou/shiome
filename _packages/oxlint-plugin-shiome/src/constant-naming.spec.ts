import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { constantNaming } from './constant-naming.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const object = "const Status = { Active: 'ACTIVE' } as const;";
const type = 'type Status = (typeof Status)[keyof typeof Status];';

new RuleTester({ languageOptions: { parserOptions: { lang: 'tsx' } } }).run(
  'constant-naming',
  constantNaming,
  {
    valid: [
      `${object}\n${type}`,
      `export ${object}\nexport ${type}`,
      'const maxBytes = 5;',
      "const labels = { a: 'A' };",
      'const Button = () => <button />;',
      'const UrlSchema = v.string();',
      'const key = env.API_KEY;',
    ],
    invalid: [
      { code: `${object}\n\n${type}`, errors: [{ messageId: 'detachedType' }] },
      { code: object, errors: [{ messageId: 'detachedType' }] },
      {
        code: `${object.replace('Status', 'status')}\n${type.replaceAll('typeof Status', 'typeof status')}`,
        errors: [{ messageId: 'differentTypeName' }],
      },
      { code: 'const MAX_BYTES = 5;', errors: [{ messageId: 'upperCase' }] },
      { code: "const COLORS = ['text'];", errors: [{ messageId: 'upperCase' }] },
      { code: "const Labels = { a: 'A' };", errors: [{ messageId: 'reservedPascalCase' }] },
    ],
  },
);
