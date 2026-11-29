// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://taxikules.de",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [sitemap()],
  redirects: {
    // Old URLs from the React version
    "/kassel": "/",
    "/cookies": "/datenschutz",
  },
});
