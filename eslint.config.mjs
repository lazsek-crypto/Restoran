import { defineConfig } from 'eslint/config';
import next from 'eslint-config-next';

export default defineConfig([
  { extends: [...next] },
  // Plain <a> on purpose: next/link would prefetch the ordering app into the home page.
  { rules: { '@next/next/no-html-link-for-pages': 'off' } },
]);
