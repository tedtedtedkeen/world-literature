// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub Pages: сайт живёт по адресу tedtedtedkeen.github.io/world-literature/
export default defineConfig({
  site: 'https://tedtedtedkeen.github.io',
  base: '/world-literature',
  integrations: [mdx()],
  // Раздел переименован: «Герои и легенды» → «Боги и монстры». Старый адрес ведёт на новый.
  redirects: { '/geroi-i-legendy': '/world-literature/bogi-i-monstry' },
});
