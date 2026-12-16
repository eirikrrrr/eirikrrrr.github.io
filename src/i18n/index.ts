/**
 * Núcleo de internacionalización.
 *
 * El sitio tiene dos idiomas: español (por defecto, en la raíz) e inglés
 * (bajo el prefijo `/en`). La configuración vive en `astro.config.mjs`
 * (`i18n` con `prefixDefaultLocale: false`), y aquí están los tipos y las
 * utilidades de rutas que comparten componentes y páginas.
 */

export type Locale = 'es' | 'en';

export const LOCALES: Locale[] = ['es', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

/** Normaliza el valor que da `Astro.currentLocale` a un `Locale` seguro. */
export function toLocale(value: string | undefined | null): Locale {
  return value === 'en' ? 'en' : 'es';
}

/** El otro idioma: para el conmutador. */
export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

/** Etiqueta corta del idioma (la que se ve en el botón). */
export const LOCALE_LABEL: Record<Locale, string> = {
  es: 'ES',
  en: 'EN',
};

/**
 * Prefija una ruta interna (expresada siempre en su forma base/española,
 * p. ej. '/', '/cv', '/#proyectos', '/proyectos/x') con el idioma dado.
 */
export function localizePath(path: string, locale: Locale): string {
  if (locale === 'es') return path;
  if (path === '/') return '/en';
  // Ancla en la home ('/#seccion' -> '/en#seccion').
  if (path.startsWith('/#')) return '/en' + path.slice(1);
  // Ruta normal ('/cv' -> '/en/cv').
  return '/en' + path;
}

/**
 * Dada la ruta actual (`Astro.url.pathname`, que en build puede traer
 * `.html`), devuelve la ruta equivalente en el idioma `target`. La usa el
 * conmutador de idioma para enlazar la misma página en el otro idioma.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  let p = pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  if (p.length > 1) p = p.replace(/\/$/, '');
  if (p === '') p = '/';

  // Quita el prefijo /en para quedarnos con la ruta base (española).
  let base = p;
  if (p === '/en') base = '/';
  else if (p.startsWith('/en/')) base = p.slice(3);

  return localizePath(base, target);
}

/**
 * A partir de la ruta actual, devuelve la ruta base (forma española, sin
 * prefijo ni `.html`). Útil para construir los `hreflang` alternos.
 */
export function basePath(pathname: string): string {
  return switchLocalePath(pathname, 'es');
}
