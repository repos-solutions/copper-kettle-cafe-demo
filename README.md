# The Copper Kettle: café website (demo)

A responsive, accessible, static website for **The Copper Kettle**, a fictional independent café in
Swansea. Built as a portfolio demonstration and as the starting point for other small-business
sites.

> The Copper Kettle is fictional. Its address, phone number and email are deliberately not real,
> and the site tells search engines not to index it (see `seo.allowIndexing` in
> `src/config/site.ts`).

## Features

- **Five pages**: Home, Our Story, Menu, Gallery and Contact, plus Privacy, 404 and form
  thank-you pages
- **Responsive navigation** with an accessible mobile menu
- **Typed content**: menu, testimonials, gallery and Markdown pages are validated at build time
- **Menu** with sized prices, dietary tags and an allergen notice
- **Gallery** with category filters and a keyboard-accessible lightbox
- **Contact and booking enquiry forms** using Netlify Forms, with inline validation and spam
  protection
- **Opening hours** that drive the footer, the booking form's time slots and structured data
- **Google Map** that only loads after the visitor opts in (no cookies until then)
- **SEO**: meta and social tags, sharing image, sitemap, robots.txt and schema.org structured data
- **Accessibility**: WCAG AA colour contrast, skip link, visible focus, and everything works
  without JavaScript

## Tech stack

- [Astro](https://astro.build) 7 with static output
- TypeScript (`strictest` preset) and plain CSS (design tokens with custom properties)
- Self-hosted fonts: Fraunces and Source Sans 3
- Prettier, GitHub Actions CI, and Netlify hosting and forms

## Requirements

- Node.js **22.23.4 or later** (see `.nvmrc`)
- npm (comes with Node.js)

## Getting started

```sh
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
```

In development, form submissions are simulated and logged to the browser console.

## Commands

| Command                | What it does                                          |
| :--------------------- | :---------------------------------------------------- |
| `npm run dev`          | Start the local dev server with live reload           |
| `npm run check`        | Type-check `.astro` and `.ts` files                   |
| `npm run build`        | Type-check, then build the static site into `./dist/` |
| `npm run preview`      | Serve the built `./dist/` folder locally              |
| `npm run format`       | Format all files with Prettier                        |
| `npm run format:check` | Report unformatted files (used in CI)                 |

## Project structure

```text
public/              favicons, sharing image, web manifest (copied as-is)
src/
├── assets/          images processed by Astro (optimised at build time)
├── components/
│   ├── blocks/      page sections: Hero, MenuSection, GalleryGrid, VisitUs…
│   ├── forms/       Form, FormField, SelectField, ContactForm, BookingForm
│   ├── layout/      SiteHeader, SiteNav, SiteFooter, SkipLink
│   ├── seo/         SEO meta tags, LocalBusinessSchema (JSON-LD)
│   └── ui/          Button, Icon, Logo, Section, Lightbox, Prose…
├── config/site.ts   ← everything specific to this business
├── content/         menu.yaml, testimonials.yaml, gallery.yaml, pages/*.md
├── content.config.ts  content collections (connects content to schemas)
├── layouts/         BaseLayout, PageLayout
├── lib/             helpers: content queries, hours, prices, maps…
├── pages/           one file per route
├── schemas/         Zod schemas for content (reusable)
├── scripts/         client-side TypeScript: nav, gallery, lightbox, forms, booking
├── styles/          tokens.css, reset.css, global.css, utilities.css, forms.css
└── types/           shared TypeScript types (business.ts)
```

## Editing content

| To change…                                      | Edit                                |
| :---------------------------------------------- | :---------------------------------- |
| Name, address, phone, opening hours, navigation | `src/config/site.ts`                |
| Colours, fonts, spacing                         | `src/styles/tokens.css`             |
| Menu                                            | `src/content/menu.yaml`             |
| Testimonials                                    | `src/content/testimonials.yaml`     |
| Gallery photos                                  | `src/content/gallery.yaml` + images |
| Our Story, Privacy notice                       | `src/content/pages/*.md`            |

The build fails with a clear message if content doesn't match its schema (for example, a
missing price or an unknown dietary code).

## Deployment

The site deploys automatically from the `main` branch on **Netlify**, using Netlify Forms. It can
move to **Cloudflare Pages with Web3Forms** without code changes: the forms provider, site address
and map key are build settings (environment variables), and the security headers in
`public/_headers` work on both hosts. See [`docs/hosting.md`](docs/hosting.md) for the settings
and a step-by-step switch-over checklist, and `.env.example` for the variables.

One-off Netlify setup:

1. **Forms → Enable form detection**, then redeploy.
2. **Forms → Submission notifications**: add an email notification for **Any form**.
3. Optional: set `PUBLIC_GOOGLE_MAPS_EMBED_KEY` (Project configuration → Environment variables)
   to use Google's official Maps Embed API.

## Reusing for another business

1. Replace `src/config/site.ts` and the files in `src/content/`.
2. Adjust the colours and fonts in `src/styles/tokens.css`.
3. Replace the logo in `src/components/ui/Logo.astro` and the images in `public/`.
4. Set `seo.allowIndexing` to `true` for a real business.

## Licence

Demo project. All business details are fictional. Fonts are licensed under the SIL Open Font
License.
