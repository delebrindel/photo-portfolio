// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://photo.ctorres.lat',
  compressHTML: true,
  vite: {
    css: {
      preprocessorOptions: {},
    },
  },
});
