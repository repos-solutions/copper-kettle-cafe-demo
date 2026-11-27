# The Copper Kettle: café website (demo)

A responsive, static website for **The Copper Kettle**, a fictional independent café in
Swansea. Built as a portfolio demonstration.

## Tech stack

- [Astro](https://astro.build) 7 with static output (plain HTML/CSS, minimal JavaScript)
- TypeScript (`strictest` preset)
- HTML and CSS (design tokens with CSS custom properties, no CSS framework)
- Prettier for formatting
- Hosting: Netlify (including Netlify Forms for the contact and booking forms)

## Requirements

- Node.js **22.23.4 or later** (see `.nvmrc` and `engines` in `package.json`)
- npm (comes with Node.js)

## Getting started

```sh
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
```

## Commands

| Command                | What it does                                          |
| :--------------------- | :---------------------------------------------------- |
| `npm run dev`          | Start the local dev server with live reload           |
| `npm run check`        | Type-check `.astro` and `.ts` files                   |
| `npm run build`        | Type-check, then build the static site into `./dist/` |
| `npm run preview`      | Serve the built `./dist/` folder locally              |
| `npm run format`       | Format all files with Prettier                        |
| `npm run format:check` | Report files that are not formatted (used in CI)      |

## Project structure (planned)

```text
src/
├── assets/       # images processed by Astro (optimised at build time)
├── components/   # layout/, ui/, blocks/, forms/, seo/
├── config/       # site.ts: business details, hours, navigation
├── content/      # menu, testimonials, gallery (content collections)
├── layouts/      # BaseLayout, PageLayout
├── pages/        # one file per route
├── scripts/      # small client-side TypeScript (nav, lightbox, forms)
└── styles/       # tokens.css, reset.css, global.css
```

## Pages

Home · Our Story · Menu · Gallery · Contact

## Licence

Demo project. All business details are fictional.
