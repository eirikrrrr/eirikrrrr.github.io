import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { perfil } from '@/data/perfil';
import { obtenerPosts } from '../../lib/blog';

export async function GET(context: APIContext) {
  const posts = await obtenerPosts();
  return rss({
    title: `Blog — ${perfil.nombre}`,
    description: `Notas de ${perfil.nombreCorto} sobre automatización de redes, IA y las herramientas que construyo.`,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.titulo,
      description: post.data.descripcion,
      pubDate: post.data.fecha,
      categories: post.data.etiquetas,
      link: `/blog/${post.id}`,
    })),
    customData: '<language>es-es</language>',
    // El sitio usa `trailingSlash: 'never'`: /blog/post, no /blog/post/.
    trailingSlash: false,
  });
}
