// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://logbook.rocks",
  trailingSlash: "always",
  integrations: [sitemap()],
  i18n: {
    defaultLocale: "fa",
    locales: ["fa", "en", "ar", "fr", "de"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    resolve: {
      alias: {
        "@tcs-shared": "/packages/tcs-shared",
      },
    },
  },
});
