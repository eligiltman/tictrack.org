// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow from
// actions/configure-pages, so the site works both at
// https://eligiltman.github.io/tictrack.org/ and on a custom domain.
const site = process.env.SITE_URL || 'https://eligiltman.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // Keep whitespace around inline tags (e.g. <strong>) that start or end a source line.
  compressHTML: false,
});
