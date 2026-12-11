import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Posts publicables, del más reciente al más antiguo. Los borradores solo
 * aparecen en desarrollo (`npm run retro:dev`), nunca en el build.
 */
export async function obtenerPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.borrador);
  return posts.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

/** Fecha legible: «11 dic 2026». */
export function fechaLarga(fecha: Date): string {
  return fecha.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Fecha ISO (AAAA-MM-DD), para `<time datetime>` y el listado tipo DIR. */
export function fechaIso(fecha: Date): string {
  return fecha.toISOString().slice(0, 10);
}

/** Minutos de lectura aproximados (200 palabras por minuto). */
export function minutosLectura(texto: string | undefined): number {
  const palabras = (texto ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

/** Nombre de archivo 8.3 a lo MS-DOS, como en las fichas de proyecto. */
export function nombreArchivo(id: string): string {
  return `${id.toUpperCase().replace(/[^A-Z0-9]/g, '_').slice(0, 8)}.TXT`;
}
