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
  
  // required for test environment on github pages
  // site: "https://h0livier.github.io",
  // base: "/astro-portfolio",

  // required for production environment on olivierhayot.be
  site: "https://www.olivierhayot.be",
  
  trailingSlash: "ignore",
});