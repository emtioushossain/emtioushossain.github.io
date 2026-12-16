import { defineConfig } from 'astro/config';

// User site: served from the domain root, so no `base` path.
export default defineConfig({
  site: 'https://emtioushossain.github.io',
  trailingSlash: 'ignore',
  // Inline the CSS into each page: no render-blocking stylesheet requests before first paint.
  build: { inlineStylesheets: 'always' },
});
