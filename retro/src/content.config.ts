/**
 * Colecciones de contenido de la variante retro.
 *
 * Los posts del blog viven fuera de `retro/`, en `src/content/blog/`, junto
 * al resto del contenido del sitio (`src/data/`). Cada archivo `.md` es un
 * post y su nombre de archivo es la URL: `mi-post.md` → `/blog/mi-post`.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // La ruta es relativa a la raíz del proyecto Astro, que aquí es `retro/`.
  loader: glob({ pattern: '**/*.md', base: '../src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    /** Resumen de una o dos frases: listado, meta description y RSS. */
    descripcion: z.string(),
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    etiquetas: z.array(z.string()).default([]),
    /** Un borrador se ve con `retro:dev` pero no se publica. */
    borrador: z.boolean().default(false),
  }),
});

export const collections = { blog };
