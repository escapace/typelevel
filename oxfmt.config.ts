import { defineConfig } from 'oxfmt'

/*
 * The shared escapace formatting, as in oxlint-config-escapace's oxfmt.config.ts.
 * `sortPackageJson` is off because syncpack owns package.json order.
 */
export default defineConfig({
  arrowParens: 'always',
  bracketSameLine: false,
  bracketSpacing: true,
  htmlWhitespaceSensitivity: 'strict',
  ignorePatterns: ['.cache', '.firecrawl', 'coverage', 'lib', 'pnpm-lock.yaml'],
  printWidth: 100,
  quoteProps: 'consistent',
  semi: false,
  singleQuote: true,
  sortPackageJson: false,
  tabWidth: 2,
  trailingComma: 'all',
})
