import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chocolaterieperrier.ch/',
  base: '/',
  integrations: [sitemap()],
});
