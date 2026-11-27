// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Final URL of the live site. Used for canonical links and the sitemap.
  // Update this once the Netlify site (or a custom domain) is set up.
  site: 'https://copper-kettle-cafe-demo.netlify.app',

  // Prerender every page to plain HTML at build time (this is Astro's default,
  // stated here so the intent is explicit).
  output: 'static',

  server: {
    // Open the browser automatically when running `npm run dev`.
    open: true,
  },
});
