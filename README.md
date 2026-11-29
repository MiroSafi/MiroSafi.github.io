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
| Colors, fonts, spacing (design tokens) | `src/styles/global.css` |
| Page sections | `src/components/` |
| Pages (home, Impressum, Datenschutz, 404) | `src/pages/` |
| Images, video, favicon, CNAME | `public/` |

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to the `gh-pages` branch. GitHub Pages serves that branch at taxikules.de.

A manual deploy is still possible with `npm run deploy`.
