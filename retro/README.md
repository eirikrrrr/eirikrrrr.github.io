# Variante retro

Rediseño del sitio con aspecto de página web de los 90 (Netscape / Windows 95):
fondo blanco, enlaces azules, ventanas grises en relieve y listados tipo `DIR`.

No duplica contenido: lee `../src/data`, la foto de `../src/assets` y los
ficheros de `../public` (CV en PDF, favicon…). Para cambiar un texto se edita
lo mismo que en el sitio principal.

| Comando | Qué hace |
|---|---|
| `npm run retro:build` | Genera el sitio en `dist-retro/` |
| `npm run retro:preview` | Sirve `dist-retro/` (añade `-- --host <IP-LAN>` para verlo desde otro equipo) |
| `npm run retro:dev` | Servidor de desarrollo en `localhost:4322` |
| `npm run retro:check` | Comprobación de tipos y plantillas |

El blog (`/blog`) solo existe aquí. Las entradas están en
`../src/content/blog/*.md` y la colección se define en `src/content.config.ts`
(ver el README principal).

Notas:

- `astro dev --host <IP concreta>` falla en Astro 7 (`resolvedUrls.local`
  queda vacío). Para revisarlo en la LAN, usa `retro:build` + `retro:preview`.
- Legibilidad: el texto corrido va en IBM Plex Mono; la fuente pixelada
  (VT323) solo en títulos. No usa JavaScript; el único movimiento es el cursor
  del nombre, que se detiene con «reducir movimiento».
- El despliegue (`.github/workflows/deploy.yml`) sigue publicando solo el
  sitio principal.
