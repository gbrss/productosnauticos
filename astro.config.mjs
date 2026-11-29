import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://productosnauticos.cl',
  integrations: [
    sitemap({
      // El feed de Google no es una página navegable; fuera del sitemap.
      filter: (page) => !page.includes('/google-feed'),
    }),
  ],
});
