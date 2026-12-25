import { cloudflare } from '@cloudflare/vite-plugin';
import { cloudflareTest } from '@cloudflare/vitest-plugin';
import solid from '@solidjs/vite-plugin';
import solidV2 from 'eslint-plugin-solid/configs/v2';
import { fileRoutes } from 'filesystem-routing/vite';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
  fmt: { singleQuote: true, sortPackageJson: { sortScripts: true } },
  lint: {
    plugins: ['import', 'jsx-a11y', 'oxc', 'typescript', 'unicorn', 'vitest'],
    jsPlugins: [
      'eslint-plugin-solid',
      'oxlint-plugin-shiome',
      { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
    ],
    categories: { correctness: 'error', suspicious: 'error', perf: 'error' },
    settings: solidV2.settings,
    rules: {
      ...solidV2.rules,
      curly: 'error',
      'func-style': 'error',
      'import/no-default-export': 'error',
      'import/no-mutable-exports': 'error',
      'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
      'jsx-a11y/control-has-associated-label': ['error', { depth: 3 }],
      'jsx-a11y/no-redundant-roles': ['error', { ul: ['list'] }],
      'prefer-arrow-callback': 'error',
      'typescript/explicit-function-return-type': 'error',
      'typescript/no-non-null-assertion': 'error',
      'typescript/only-throw-error': 'error',
      'unicorn/prefer-number-properties': 'error',
      'shiome/constant-naming': 'error',
      'shiome/no-component-style': 'error',
      'shiome/no-dynamic-message-key': 'error',
      'shiome/no-primitive-wrapper': 'error',
      'shiome/no-switch': 'error',
      'shiome/valibot-naming': 'error',
      'shiome/valibot-trim': 'error',
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    overrides: [
      {
        files: [
          '*.config.ts',
          '_packages/oxlint-plugin-shiome/src/index.ts',
          'src/routes/**',
          'worker/index.ts',
        ],
        rules: { 'import/no-default-export': 'off' },
      },
    ],
    options: { denyWarnings: true, typeAware: true, typeCheck: true },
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
