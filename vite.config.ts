import { cloudflare } from '@cloudflare/vite-plugin';
import { cloudflareTest } from '@cloudflare/vitest-plugin';
import solid from '@solidjs/vite-plugin';
import solidV2 from 'eslint-plugin-solid/configs/v2';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  fmt: { singleQuote: true, sortPackageJson: { sortScripts: true } },
  lint: {
    jsPlugins: ['eslint-plugin-solid', { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    settings: solidV2.settings,
    rules: { ...solidV2.rules, 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [solid(), cloudflare()]),
  build: { assetsInlineLimit: (filePath) => (/\.woff2?$/.test(filePath) ? false : undefined) },
  test: {
    projects: [
      {
        plugins: [cloudflareTest({ config: true })],
        test: { name: 'worker', include: ['test/**/*.spec.ts'] },
      },
      { test: { name: 'ui', include: ['src/**/*.spec.ts'] } },
    ],
  },
});
