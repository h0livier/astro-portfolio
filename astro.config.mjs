// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    assetsPrefix: './',
  },
  site: "https://www.olivierhayot.be",
  trailingSlash: "ignore",
  base: "/h0livier",
});