# Taxikules – Taxi Kassel 1a

Website for [taxikules.de](https://taxikules.de), built with [Astro](https://astro.build).
Every page is generated as plain HTML at build time.

## Working on the site

```sh
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # production build into dist/
```

Requires Node.js 22.

## Where things live

| What | Where |
| --- | --- |
| Phone, WhatsApp, e-mail, address, prices | `src/data/business.ts` |
| All texts, one file per language (German, English, Russian, Arabic) | `src/i18n/de.ts`, `en.ts`, `ru.ts`, `ar.ts` |
| Service detail pages: which pages exist and their photo | `src/data/servicePages.ts` |
| Home page and service page layouts (shared by all languages) | `src/views/` |
| Photos and their licenses (shown on /bildnachweise) | `src/assets/photos/` and `credits.json` |
| Consent banner and Google Tag Manager ID | `src/components/ConsentBanner.astro` |
| Colors, fonts, spacing (design tokens) | `src/styles/global.css` |
| Page sections | `src/components/` |
| Pages (home, service pages, Impressum, Datenschutz, 404) | `src/pages/` |
| Favicon, CNAME, robots.txt | `public/` |

## Languages

German is served at the root (`/`), English, Russian and Arabic under `/en/`, `/ru/` and `/ar/`.
Every text lives in `src/i18n/<language>.ts`; all four files have the same shape, so a missing
or extra text is a build error. Arabic pages are rendered right to left (`dir="rtl"`), so use
logical CSS properties (`inset-inline-start`, `padding-inline`, …) instead of `left`/`right`.
Impressum, Datenschutz and Bildnachweise exist in German only; the other languages link to them.
Booking requests from a translated page arrive with a `[Sprache der Anfrage: …]` line in the message.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to the `gh-pages` branch. GitHub Pages serves that branch at taxikules.de.

Every pull request also runs Lighthouse (`.github/workflows/lighthouse.yml`, thresholds in
`lighthouserc.json`). The report links show up in the workflow run.

A manual deploy is still possible with `npm run deploy`.
