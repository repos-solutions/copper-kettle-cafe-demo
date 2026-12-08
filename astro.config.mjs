// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, envField } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Final URL of the live site, used for canonical links, the sitemap and
  // structured data. Set SITE_URL in the hosting dashboard to override it
  // (e.g. when moving host or adding a custom domain); no code change needed.
  site: process.env['SITE_URL'] || 'https://copper-kettle-cafe-demo-9hjc.netlify.app',

  // Prerender every page to plain HTML at build time (this is Astro's default,
  // stated here so the intent is explicit).
  output: 'static',

  integrations: [
    // Generates sitemap-index.xml for search engines at build time.
    // Pages that shouldn't be listed (e.g. the form thank-you page) are filtered out.
    sitemap({
      filter: (page) => !page.includes('/thank-you'),
    }),
  ],

  // Settings read at build time from environment variables (set them in the
  // hosting dashboard, or in a local .env file). Astro checks them on every
  // build and stops with a clear error if a value is invalid.
  // See docs/hosting.md and .env.example.
  env: {
    schema: {
      // Which service receives form submissions: "netlify" or "web3forms"
      PUBLIC_FORMS_PROVIDER: envField.enum({
        context: 'server',
        access: 'public',
        values: ['netlify', 'web3forms'],
        default: 'netlify',
      }),
      // Web3Forms access key (needed only when PUBLIC_FORMS_PROVIDER is "web3forms")
      PUBLIC_WEB3FORMS_ACCESS_KEY: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
      // Optional Google Maps Embed API key (see src/lib/maps.ts)
      PUBLIC_GOOGLE_MAPS_EMBED_KEY: envField.string({
        context: 'server',
        access: 'public',
        optional: true,
      }),
    },
  },

  server: {
    // Open the browser automatically when running `npm run dev`.
    open: true,
  },
});
