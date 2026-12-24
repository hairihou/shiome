import { expect, test } from 'vite-plus/test';
import { preferredLocale } from './locale.ts';

test.each([
  [['ja-JP', 'en-US'], 'ja'],
  [['en-GB', 'ja'], 'en'],
  [['fr-FR', 'ja'], 'ja'],
  [['fr-FR'], 'en'],
  [[], 'en'],
])('%j uses %s', (languages, locale) => {
  expect(preferredLocale(languages)).toBe(locale);
});
