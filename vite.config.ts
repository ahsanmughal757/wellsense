import { defineConfig } from 'vite';
import shopify from 'vite-plugin-shopify';

// vite-plugin-shopify does the heavy lifting:
// - watches src/entrypoints/*, emits fingerprinted files into /assets
// - auto-injects the {{ 'theme.js' | asset_url | script_tag }} snippet
//   into theme.liquid for you (via snippets/vite-tag.liquid)
// - runs a dev server with HMR that Liquid sections can hot-reload against
export default defineConfig({
  plugins: [
    shopify({
      sourceCodeDir: 'src',
      entrypointsDir: 'src/entrypoints',
      snippetFile: 'vite-tag.liquid',
    }),
  ],
  build: {
    // vite-plugin-shopify overrides outDir to /assets automatically,
    // but being explicit here avoids surprises on custom setups.
    outDir: 'assets',
    emptyOutDir: false,
    manifest: true,
  },
});
