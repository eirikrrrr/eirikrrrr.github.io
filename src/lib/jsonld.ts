/**
 * Datos estructurados schema.org.
 *
 * El objetivo es que Google entienda que el sitio describe a una *persona*
 * concreta —una entidad— y no un texto suelto. Se emite un @graph con nodos
 * enlazados por @id para que las relaciones sean explícitas.
 *
 * Todo es bilingüe: cada función recibe un `locale` (por defecto 'es', para
 * que la variante retro —solo en español— lo siga usando sin cambios). El
 * `@id` de la persona y del sitio es estable entre idiomas: es la misma
 * entidad descrita en dos idiomas, no dos entidades distintas.
 */
import { getPerfil } from '@/data/perfil';
import { getExperiencia } from '@/data/experiencia';
import { getProyectos } from '@/data/proyectos';
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/i18n';

const SITIO = 'https://eirikrrrr.github.io';
const PERSONA_ID = `${SITIO}/#persona`;
const SITIO_ID = `${SITIO}/#sitio`;

function urlAbs(path: string, locale: Locale): string {
  return `${SITIO}${localizePath(path, locale)}`;
}

const idioma: Record<Locale, string> = { es: 'es-ES', en: 'en' };
const region: Record<Locale, string> = { es: 'Comunidad Valenciana', en: 'Valencian Community' };

function construirPersona(locale: Locale) {
  const perfil = getPerfil(locale);
  const experiencia = getExperiencia(locale);
  return {
    '@type': 'Person',
    '@id': PERSONA_ID,
    name: perfil.nombre,
    alternateName: 'eirikrrrr',
    url: `${SITIO}/`,
    image: `${SITIO}/profile-picture.jpg`,
    jobTitle: perfil.rol,
    description: perfil.claim,
    email: `mailto:${perfil.email}`,
    knowsAbout: [...perfil.temas],
    knowsLanguage: perfil.idiomas.map((i) => ({ '@type': 'Language', name: i.idioma })),
    nationality: { '@type': 'Country', name: 'Venezuela' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: perfil.ubicacionCorta,
      addressRegion: region[locale],
      addressCountry: perfil.pais,
    },
    // `sameAs` recíproco con LinkedIn y GitHub: la señal de entidad más fuerte
    // que se puede construir sin backlinks externos.
    sameAs: [perfil.linkedin, perfil.github],
    hasOccupation: {
      '@type': 'Occupation',
      name: perfil.rol,
      occupationalCategory: '15-1244.00', // O*NET: Network and Computer Systems Administrators
      skills: perfil.temas.join(', '),
    },
    worksFor: experiencia
      .filter((p) => p.hasta === null)
      .map((p) => ({ '@type': 'Organization', name: p.empresa })),
  };
}

function construirSitio(locale: Locale) {
  const perfil = getPerfil(locale);
  return {
    '@type': 'WebSite',
    '@id': SITIO_ID,
    url: `${SITIO}/`,
    name: `${perfil.nombre} — ${perfil.rol}`,
    description: perfil.descripcion,
    inLanguage: idioma[locale],
    publisher: { '@id': PERSONA_ID },
  };
}

/** Home: ProfilePage + Person + WebSite. */
export function jsonLdInicio(locale: Locale = DEFAULT_LOCALE) {
  const perfil = getPerfil(locale);
  const proyectos = getProyectos(locale);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      construirPersona(locale),
      construirSitio(locale),
      {
        '@type': 'ProfilePage',
        '@id': `${SITIO}/#profilepage`,
        url: urlAbs('/', locale),
        name: `${perfil.nombre} — ${perfil.rol}`,
        description: perfil.descripcion,
        inLanguage: idioma[locale],
        isPartOf: { '@id': SITIO_ID },
        about: { '@id': PERSONA_ID },
        mainEntity: { '@id': PERSONA_ID },
        hasPart: proyectos.map((p) => ({
          '@type': 'CreativeWork',
          name: p.titulo,
          url: urlAbs(`/proyectos/${p.slug}`, locale),
        })),
      },
    ],
  };
}

/** Página de proyecto: CreativeWork atribuido a la persona + migas. */
export function jsonLdProyecto(
  proyecto: { slug: string; titulo: string; tituloCorto: string; descripcion: string; tecnologias: readonly string[] },
  locale: Locale = DEFAULT_LOCALE,
) {
  const t = locale === 'en'
    ? { inicio: 'Home', proyectos: 'Projects' }
    : { inicio: 'Inicio', proyectos: 'Proyectos' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      construirPersona(locale),
      {
        '@type': 'CreativeWork',
        '@id': `${urlAbs(`/proyectos/${proyecto.slug}`, locale)}#obra`,
        name: proyecto.titulo,
        headline: proyecto.titulo,
        description: proyecto.descripcion,
        url: urlAbs(`/proyectos/${proyecto.slug}`, locale),
        inLanguage: idioma[locale],
        author: { '@id': PERSONA_ID },
        creator: { '@id': PERSONA_ID },
        keywords: proyecto.tecnologias.join(', '),
        isPartOf: { '@id': SITIO_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.inicio, item: urlAbs('/', locale) },
          { '@type': 'ListItem', position: 2, name: t.proyectos, item: urlAbs('/#proyectos', locale) },
          { '@type': 'ListItem', position: 3, name: proyecto.tituloCorto },
        ],
      },
    ],
  };
}

/** CV. */
export function jsonLdCv(locale: Locale = DEFAULT_LOCALE) {
  const perfil = getPerfil(locale);
  const nombre = perfil.nombre;
  const name = locale === 'en' ? `${nombre}'s résumé` : `Currículum de ${nombre}`;
  const description =
    locale === 'en'
      ? `${nombre}'s résumé, ${perfil.rol}. Experience, projects and tech stack.`
      : `Currículum de ${nombre}, ${perfil.rol}. Experiencia, proyectos y stack técnico.`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      construirPersona(locale),
      {
        '@type': 'WebPage',
        '@id': `${urlAbs('/cv', locale)}#pagina`,
        url: urlAbs('/cv', locale),
        name,
        description,
        inLanguage: idioma[locale],
        isPartOf: { '@id': SITIO_ID },
        about: { '@id': PERSONA_ID },
      },
    ],
  };
}

/** Entrada del blog (variante retro): BlogPosting atribuido a la persona + migas. */
export function jsonLdPost(post: {
  slug: string;
  titulo: string;
  descripcion: string;
  fecha: Date;
  actualizado?: Date;
  etiquetas: string[];
}) {
  const perfil = getPerfil(DEFAULT_LOCALE);
  const url = `${perfil.sitio}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      construirPersona(DEFAULT_LOCALE),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#entrada`,
        headline: post.titulo,
        description: post.descripcion,
        url,
        mainEntityOfPage: url,
        datePublished: post.fecha.toISOString(),
        dateModified: (post.actualizado ?? post.fecha).toISOString(),
        inLanguage: 'es-ES',
        author: { '@id': PERSONA_ID },
        publisher: { '@id': PERSONA_ID },
        keywords: post.etiquetas.join(', '),
        isPartOf: { '@id': SITIO_ID },
        image: `${perfil.sitio}/og-image.png`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${perfil.sitio}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${perfil.sitio}/blog` },
          { '@type': 'ListItem', position: 3, name: post.titulo },
        ],
      },
    ],
  };
}
