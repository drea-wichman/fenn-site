// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
site: 'https://fenn.wichman.io',
// Keep all CSS and JS in separate files, never inlined into the HTML,
// so the Content Security Policy in Layout.astro can allow 'self' only.
build: {
  inlineStylesheets: 'never',
},
vite: {
  build: {
    assetsInlineLimit: 0,
  },
},
});
