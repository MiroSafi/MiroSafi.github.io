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
| Phone, WhatsApp, e-mail, address, prices, services | `src/data/business.ts` |
| Service detail pages (Krankenfahrten, Flughafen, …): texts and FAQ | `src/data/servicePages.ts` |
| Photos and their licenses (shown on /bildnachweise) | `src/assets/photos/` and `credits.json` |
| Consent banner and Google Tag Manager ID | `src/components/ConsentBanner.astro` |
| Colors, fonts, spacing (design tokens) | `src/styles/global.css` |
| Page sections | `src/components/` |
| Pages (home, service pages, Impressum, Datenschutz, 404) | `src/pages/` |
| Favicon, CNAME, robots.txt | `public/` |

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to the `gh-pages` branch. GitHub Pages serves that branch at taxikules.de.

Every pull request also runs Lighthouse (`.github/workflows/lighthouse.yml`, thresholds in
`lighthouserc.json`). The report links show up in the workflow run.

A manual deploy is still possible with `npm run deploy`.
