import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chocolaterieperrier.ch/',
  base: '/',
  integrations: [
    sitemap({
      // /home/ is only a redirect stub to /; keep it out of the sitemap.
      filter: (page) => !page.endsWith('/home/') && !page.endsWith('/home'),
    }),
  ],
});
