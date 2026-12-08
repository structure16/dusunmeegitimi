import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://dusunmeegitimi.com.tr",
  integrations: [sitemap()],
  output: "static",
  trailingSlash: "always",
});
