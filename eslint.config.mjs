import js from '@eslint/js'
import next from '@next/eslint-plugin-next'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

const NO_EFFECTS =
  'Efekat ovde nije potreban: izvedi vrednost pri renderu, koristi događaj, CSS animaciju ili useSyncExternalStore.'

export default defineConfig(
  globalIgnores([
    '.next',
    'out',
    'node_modules',
    'next-env.d.ts',
    'playwright-report',
    'test-results',
    'ucenje',
    '.claude',
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [
      jsxA11y.flatConfigs.recommended,
      reactHooks.configs.flat.recommended,
      next.configs['core-web-vitals'],
    ],
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      'prefer-arrow-callback': 'error',
      'func-style': ['error', 'expression'],
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              importNames: ['useEffect', 'useLayoutEffect', 'useInsertionEffect'],
              message: NO_EFFECTS,
            },
          ],
        },
      ],
      // Region koji se skroluje mora da primi fokus, inače tastatura ne može do njega.
      'jsx-a11y/no-noninteractive-tabindex': [
        'error',
        { tags: ['main'], roles: ['region', 'tabpanel'] },
      ],
    },
  },
  // Tekstovi i podaci su dugi po prirodi.
  { files: ['src/i18n/dictionaries/*', 'src/content/*'], rules: { 'max-lines': 'off' } },
  {
    files: ['scripts/*.mjs', '*.mjs'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly' } },
  },
)
