import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. Override it with SITE_URL at build time
// (for example in the Cloudflare Pages build settings).
const site = process.env.SITE_URL || 'https://elephant.commandlinecoding.in';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
