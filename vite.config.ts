import { cloudflare } from '@cloudflare/vite-plugin';
import { cloudflareTest } from '@cloudflare/vitest-plugin';
import solid from '@solidjs/vite-plugin';
import solidV2 from 'eslint-plugin-solid/configs/v2';
import { fileRoutes } from 'filesystem-routing/vite';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  fmt: { singleQuote: true, sortPackageJson: { sortScripts: true } },
  lint: {
    jsPlugins: [
      'eslint-plugin-solid',
      'oxlint-plugin-shiome',
      { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
    ],
    settings: solidV2.settings,
    rules: {
      ...solidV2.rules,
      'shiome/constant-naming': 'error',
      'shiome/no-component-style': 'error',
      'shiome/no-switch': 'error',
      'shiome/valibot-naming': 'error',
      'shiome/valibot-trim': 'error',
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [solid(), fileRoutes(), cloudflare()]),
  test: {
    projects: [
      {
        plugins: [cloudflareTest({ config: true })],
        test: { name: 'worker', include: ['worker/**/*.spec.ts'] },
      },
      { test: { name: 'ui', include: ['src/**/*.spec.ts'] } },
      { test: { name: 'packages', include: ['_packages/**/*.spec.ts'] } },
    ],
  },
});
