import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { noComponentStyle } from './no-component-style.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const errors = [{ messageId: 'styledComponent' }];

new RuleTester({ languageOptions: { parserOptions: { lang: 'tsx' } } }).run(
  'no-component-style',
  noComponentStyle,
  {
    valid: ['<Button primary />;', '<div class="a" style={{ color: "red" }} />;'],
    invalid: [
      { code: '<Button class="a" />;', errors },
      { code: '<Button style={{ color: "red" }} />;', errors },
      { code: '<Form.Field class="a" />;', errors },
    ],
  },
);
