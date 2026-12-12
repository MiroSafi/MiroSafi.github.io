// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://taxikules.de",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    sitemap({
      // Links each page to its translations (hreflang) in the sitemap.
      i18n: { defaultLocale: "de", locales: { de: "de", en: "en", ru: "ru", ar: "ar" } },
    }),
  ],
  redirects: {
    // Old URLs from the React version
    "/kassel": "/",
    "/cookies": "/datenschutz",
  },
});
