# Hosting and forms: switching from Netlify to Cloudflare Pages + Web3Forms

The site is built so it can move from **Netlify (with Netlify Forms)** to **Cloudflare Pages (with
Web3Forms)** without changing any code. Everything that differs between the two is a setting in the
hosting dashboard.

| What                       | Netlify (current)                     | Cloudflare Pages + Web3Forms                   |
| :------------------------- | :------------------------------------ | :--------------------------------------------- |
| Build command              | `npm run build` (from `netlify.toml`) | `npm run build` (set in the dashboard)         |
| Output folder              | `dist`                                | `dist`                                         |
| Node.js version            | from `.nvmrc`                         | from `.nvmrc`                                  |
| Security and cache headers | `public/_headers`                     | `public/_headers` (same file)                  |
| 404 page                   | `dist/404.html`, automatic            | `dist/404.html`, automatic                     |
| Forms                      | Netlify Forms                         | Web3Forms: set `PUBLIC_FORMS_PROVIDER`         |
| Form notification emails   | Netlify dashboard → Forms             | Web3Forms dashboard (one access key per email) |
| Site address               | default in `astro.config.mjs`         | set `SITE_URL`                                 |

CI builds both versions on every push, so the Web3Forms version is always known to work.

## Settings (environment variables)

| Variable                       | Values                           | Purpose                                               |
| :----------------------------- | :------------------------------- | :---------------------------------------------------- |
| `PUBLIC_FORMS_PROVIDER`        | `netlify` (default), `web3forms` | Which service receives form submissions               |
| `PUBLIC_WEB3FORMS_ACCESS_KEY`  | key from web3forms.com           | Required when the provider is `web3forms`             |
| `SITE_URL`                     | e.g. `https://www.example.co.uk` | The live address, for canonical links and the sitemap |
| `PUBLIC_GOOGLE_MAPS_EMBED_KEY` | optional                         | Official Google Maps Embed API key                    |

The build stops with a clear message if `PUBLIC_FORMS_PROVIDER` is `web3forms` but no access key is
set. The Web3Forms access key appears in the page's HTML: that's how Web3Forms is designed to work,
and it can only be used to send emails to the address it was created for.

## Switch-over checklist

Do this for each site. The Netlify site keeps running until the last step, so there's no downtime.

1. **Web3Forms:** go to [web3forms.com](https://web3forms.com), enter the email address that should
   receive submissions (e.g. the client's) and copy the access key from the email you receive.
2. **Cloudflare:** sign in to the Cloudflare dashboard → **Workers & Pages → Create → Pages →
   Connect to Git**. Authorise GitHub and pick the site's repository.
3. **Build settings:**
   - Framework preset: **Astro** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Environment variables** (same screen, or later under **Settings → Variables and Secrets**):
   - `PUBLIC_FORMS_PROVIDER` = `web3forms`
   - `PUBLIC_WEB3FORMS_ACCESS_KEY` = the key from step 1
   - `SITE_URL` = the address the site will finally use (for now, the `*.pages.dev` address)
5. **Deploy**, then test on the `*.pages.dev` address:
   - every page loads; a made-up address shows the 404 page
   - submit both forms and check the emails arrive (send realistic text: test-like messages may be
     treated as spam)
   - the map loads after clicking "Load the map"
   - the response headers include `Content-Security-Policy`
6. **Custom domain (if used):** in Cloudflare, **Custom domains → Set up a custom domain**, and
   update `SITE_URL` to match. Redeploy.
7. **Retire Netlify:** once the new site is confirmed, delete the Netlify project (or remove its
   custom domain first if you're moving one).

## Switching back

Set `PUBLIC_FORMS_PROVIDER=netlify` (or remove it) and redeploy on Netlify. Nothing else changes.
