// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Variante retro del sitio. Vive en su propia carpeta pero NO duplica
// contenido: lee los mismos datos (`../src/data`), la misma foto
// (`../src/assets`) y los mismos ficheros públicos (`../public`).
//
//   npm run retro:dev     → http://localhost:4322
//   npm run retro:build   → dist-retro/
const src = fileURLToPath(new URL('../src', import.meta.url));

export default defineConfig({
  site: 'https://eirikrrrr.github.io',
  base: '/',
  trailingSlash: 'never',
  publicDir: '../public',
  outDir: '../dist-retro',
  server: { port: 4322 },
  // Español por defecto en la raíz; inglés bajo /en. Las páginas en inglés
  // viven en src/pages/en/ y leen su contenido según `Astro.currentLocale`.
  // El blog es solo en español (no se duplica bajo /en).
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // La plantilla del PDF (/cv-pdf/*) se borra tras imprimirla: fuera del sitemap.
  integrations: [sitemap({ filter: (url) => !url.includes('/cv-pdf/') })],
  markdown: {
    // Tema claro: los bloques de código del blog van sobre fondo blanco.
    shikiConfig: { theme: 'github-light', wrap: false },
  },
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  vite: {
    resolve: {
      // `@/` apunta al `src/` del sitio principal: datos, foto y JSON-LD.
      alias: { '@': src },
    },
  },
});
