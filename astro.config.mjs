import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

const site = process.env.SITE_URL ?? "https://blog.rumptycloud.com";

export default defineConfig({
  site,
  integrations: [
  sitemap(), mdx()],
  markdown: {
    // As on the website: Shiki colours code for both themes, and global.css picks the light or dark colour.
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" }, defaultColor: false },
  },
});