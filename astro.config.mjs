import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://harshal-patel-in.github.io',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  integrations: [sitemap()],
  compressHTML: true,
  build: {
    assets: '_astro',
  },
});
