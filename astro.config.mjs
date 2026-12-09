// @ts-check
import { defineConfig } from 'astro/config';

// Static site. Cloudflare serves the built `dist/` folder (see wrangler.jsonc).
export default defineConfig({
  site: 'https://vince.qmade.dev',
  server: { port: 1216 },
});
