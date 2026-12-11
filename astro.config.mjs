// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The pre-Astro site served planes by name (/unicode/plane/bmp, …); the
// Astro build serves the numeric codes from planes.json (0, 1, 2, 3, E, F,
// 10). Keep the numeric routes canonical and redirect the legacy names.
// Static output emits meta-refresh pages for these.
const legacyPlaneRedirects = {
  '/unicode/plane/bmp': '/unicode/plane/0',
  '/unicode/plane/smp': '/unicode/plane/1',
  '/unicode/plane/sip': '/unicode/plane/2',
  '/unicode/plane/tip': '/unicode/plane/3',
  '/unicode/plane/ssp': '/unicode/plane/E',
  '/unicode/plane/pua-a': '/unicode/plane/F',
  '/unicode/plane/pua-b': '/unicode/plane/10',
};

// The pre-Astro site served character pages at unpadded uppercase hex
// (/unicode/char/41); the Astro build pads to 4 digits (/unicode/char/0041).
// Every codepoint below U+1000 needs the unpadded form redirected. Generate
// the entries from the same block data that powers /unicode — one source of
// truth, no hardcoded list.
const legacyCharRedirects = {};
const blocksDir = join(process.cwd(), 'public', 'unicode', 'blocks');
for (const file of readdirSync(blocksDir)) {
  if (!file.endsWith('.json')) continue;
  const { chars } = JSON.parse(readFileSync(join(blocksDir, file), 'utf-8'));
  for (const ch of chars || []) {
    const cp = ch.cp;
    if (typeof cp !== 'number' || cp < 0) continue;
    const padded = cp.toString(16).toUpperCase().padStart(4, '0');
    const unpadded = cp.toString(16).toUpperCase();
    if (unpadded !== padded) {
      legacyCharRedirects[`/unicode/char/${unpadded}`] = `/unicode/char/${padded}`;
    }
  }
}

const legacyRedirects = { ...legacyPlaneRedirects, ...legacyCharRedirects };

export default defineConfig({
  site: 'https://essenfont.github.io',
  base: '/',
  output: 'static',
  srcDir: 'src/astro',
  build: {
    format: 'directory',
  },
  redirects: legacyRedirects,
  integrations: [
    sitemap({
      // Legacy unpadded-hex redirect pages are noindex; keep any 1–3 digit
      // char URLs out of the sitemap so only canonical URLs are listed.
      filter: (page) => !/\/unicode\/char\/[0-9A-F]{1,3}$/.test(page),
    }),
    mdx(),
    vue(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
