# eirikrrrr.github.io

Sitio personal de **Erick Alejandro Graterol** — Network Automation & AI Engineer.
Landing, currículum en HTML y PDF, y fichas técnicas de proyectos.

🌐 https://eirikrrrr.github.io

## Diseño publicado

Desde diciembre de 2026 se publica la **variante retro** (`retro/`): aspecto de
página web de los 90, sin JavaScript. Lee los mismos datos de `src/data/` y los
mismos ficheros de `public/` que el diseño anterior, que sigue en `src/` y se
puede compilar con `npm run build`. Ver [`retro/README.md`](retro/README.md).

| Comando | Qué hace |
|---|---|
| `npm run retro:build` | Genera el sitio publicado en `dist-retro/` |
| `npm run pdf` | Genera los CV en PDF (es/en) en `dist-retro/` (requiere `retro:build`) |
| `npm run sitio` | `retro:build` + `pdf` — la cadena completa, igual que en CI |
| `npm run retro:preview` | Sirve `dist-retro/` en local |
| `npm run retro:check` | Comprobación de tipos y plantillas |

## Blog

Solo existe en la variante retro: `/blog` (listado), `/blog/<slug>` y el feed
`/blog/rss.xml`. Cada entrada es un archivo Markdown en `src/content/blog/`; el
nombre del archivo es la URL (`mi-post.md` → `/blog/mi-post`).

```markdown
---
titulo: Título de la entrada
descripcion: Resumen de una o dos frases (listado, SEO y RSS).
fecha: 2026-12-11
actualizado: 2026-12-20   # opcional
etiquetas: [redes, python] # opcional
borrador: true            # opcional: se ve en retro:dev, no se publica
---

Texto en Markdown…
```

Para publicar: quita `borrador: true` (o ponlo a `false`) y haz push a `main`.

## Stack

- **[Astro 7](https://astro.build)** — sitio estático, cero JavaScript en el cliente.
- **[Tailwind CSS 4](https://tailwindcss.com)** — vía `@tailwindcss/vite`.
- **TypeScript** — todo el contenido está tipado en `src/data/`.
- **Playwright** — imprime los CV en PDF (es/en) durante el despliegue.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run check` | Comprobación de tipos y plantillas |
| `npm run imagenes` | Regenera `og-image.png` y `apple-touch-icon.png` |

Para `npm run pdf` en local hace falta el navegador de Playwright una única vez:

```bash
npx playwright install chromium
```

## Editar el contenido

Todo el texto vive en `src/data/`. No hace falta tocar los componentes:

| Archivo | Contenido |
|---|---|
| `perfil.ts` | Nombre, rol, presentación, contacto, ubicación, SEO |
| `experiencia.ts` | Puestos, fechas, logros y métricas del hero |
| `proyectos.ts` | Casos técnicos — cada uno genera su página en `/proyectos/[slug]` |
| `stack.ts` | Stack técnico y los tres bloques de especialidad |
| `intereses.ts` | Aficiones y perfiles públicos (Steam, Discord, Spotify…) |

La web y el PDF leen de los mismos archivos, así que **no pueden desincronizarse**.

### CV en PDF

Los dos PDF (`cv-erick-graterol.pdf` y `cv-erick-graterol-en.pdf`) **no se editan
a mano**: se generan en cada despliegue desde `src/data/` con la plantilla de dos
columnas `retro/src/pages/cv-pdf/[lang].astro`. Para cambiar el contenido edita
los datos; para cambiar el diseño, esa plantilla. La plantilla no se publica:
el script la borra de `dist-retro/` después de imprimirla.

## Estructura

```
src/
  assets/       Imágenes procesadas por Astro (optimización automática)
  components/   Componentes .astro de cada sección
  data/         El contenido (ver tabla de arriba)
  layouts/      Base.astro — SEO, Open Graph y JSON-LD
  lib/          jsonld.ts — datos estructurados schema.org
  pages/        index · cv · 404 · proyectos/[slug]
  styles/       global.css — tokens de diseño y hoja de impresión
public/         Fuentes, favicon, robots.txt, foto, imagen OG
scripts/        Generación del PDF y de las imágenes
```

## SEO

- Datos estructurados `Person`, `WebSite`, `ProfilePage`, `CreativeWork` y `BreadcrumbList`.
- `sitemap-index.xml` generado en cada build, `robots.txt` y canonicals.
- `llms.txt` para agentes de IA, generado desde `src/data` (`retro/src/pages/llms.txt.ts`).
- Open Graph y Twitter Card con imagen propia de 1200×630.
- Sin JavaScript en el cliente, CSS crítico incrustado y tipografías autoalojadas.

Tras el primer despliegue, dar de alta el sitio en
[Google Search Console](https://search.google.com/search-console) y
[Bing Webmaster Tools](https://www.bing.com/webmasters), y enviar el sitemap.

## Despliegue

Automático en cada `push` a `main` mediante GitHub Actions
(`.github/workflows/deploy.yml`): comprueba tipos, construye, imprime el PDF y publica.

Requisito único en el repositorio: **Settings → Pages → Source: GitHub Actions**.

## Notas

- Las tipografías (`public/fonts/`) son el subconjunto latino de
  [Fontsource](https://fontsource.org) — Inter Variable y JetBrains Mono Variable —
  copiadas al repositorio para servirlas desde el propio dominio.
- La imagen Open Graph se compone con Liberation Sans, la grotesca disponible en el
  sistema. Si se instala Inter en el sistema, `npm run imagenes` la usará.
