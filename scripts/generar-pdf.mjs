/**
 * Genera los CV en PDF (español e inglés) a partir de la plantilla
 * retro/src/pages/cv-pdf/[lang].astro ya construida en dist-retro/.
 *
 * Los PDF salen de src/data, igual que la web: para cambiarlos basta con
 * editar esos archivos. Nunca hay que tocar un PDF a mano.
 *
 * Uso: npm run retro:build && npm run pdf   (o directamente `npm run sitio`)
 *
 * Si el Chromium de Playwright no está instalado, se puede indicar otro con
 * CHROMIUM_PATH=/ruta/a/chromium.
 */
import { createServer } from 'node:http';
import { readFile, rm } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const DIST = 'dist-retro';
const PUERTO = 8099;

const CVS = [
  { pagina: '/cv-pdf/es.html', salida: `${DIST}/cv-erick-graterol.pdf` },
  { pagina: '/cv-pdf/en.html', salida: `${DIST}/cv-erick-graterol-en.pdf` },
];

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

// Servidor estático mínimo: solo tiene que vivir lo que dura la impresión.
const servidor = createServer(async (req, res) => {
  try {
    let ruta = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (ruta.endsWith('/')) ruta += 'index.html';
    const archivo = join(DIST, ruta);
    const contenido = await readFile(archivo);
    res.writeHead(200, { 'content-type': TIPOS[extname(archivo)] ?? 'application/octet-stream' });
    res.end(contenido);
  } catch {
    res.writeHead(404).end('no encontrado');
  }
});

await new Promise((listo) => servidor.listen(PUERTO, '127.0.0.1', listo));

const navegador = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
try {
  for (const { pagina, salida } of CVS) {
    const tab = await navegador.newPage();
    await tab.goto(`http://127.0.0.1:${PUERTO}${pagina}`, { waitUntil: 'networkidle' });
    await tab.emulateMedia({ media: 'print' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.pdf({
      path: salida,
      printBackground: true,
      // Respeta el @page (A4, sin márgenes) de la plantilla.
      preferCSSPageSize: true,
      tagged: true, // PDF accesible, legible por lectores de pantalla y ATS
    });
    await tab.close();
    console.log(`Generado: ${salida}`);
  }
} finally {
  await navegador.close();
  servidor.close();
}

// La plantilla solo sirve para imprimir: no se publica como página.
await rm(join(DIST, 'cv-pdf'), { recursive: true, force: true });
