// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [mdx()],
  redirects: {
    '/': '/geroi-i-legendy',
  },
});
