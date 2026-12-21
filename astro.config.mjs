import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://interactive-2-5d-parallax-site.harshalpatel0210.workers.dev',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  integrations: [sitemap()],
  compressHTML: true,
  build: {
    assets: '_astro',
    inlineStylesheets: 'always',
  },
});
