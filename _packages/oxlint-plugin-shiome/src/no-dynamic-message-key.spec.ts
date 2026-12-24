import { RuleTester } from 'vite-plus/lint/plugins-dev';
import { describe, it } from 'vite-plus/test';
import { noDynamicMessageKey } from './no-dynamic-message-key.ts';

RuleTester.describe = describe;
RuleTester.it = it;

const errors = [{ messageId: 'dynamicKey' }];

new RuleTester().run('no-dynamic-message-key', noDynamicMessageKey, {
  valid: ["t('feeds.title');", "t('import.found', count);", 'other(key);'],
  invalid: [
    { code: 't(key);', errors },
    { code: 't(`outcome.${status}`);', errors },
  ],
});
