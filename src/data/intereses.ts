/**
 * Sección «Fuera del trabajo»: aficiones y rastro público en internet.
 *
 * Los perfiles con `url: null` NO se renderizan, así que el sitio nunca
 * publica un enlace roto. Rellena la URL y la tarjeta aparece sola.
 */

export interface Perfil {
  red: string;
  /** Lo que se ve en pantalla: usuario, nombre de perfil, etc. */
  handle: string;
  url: string | null;
  /** `false` para mostrar el dato sin convertirlo en enlace (p. ej. Discord). */
  enlazable?: boolean;
}

export const aficiones: string[] = [
  'Videojuegos',
  'Música',
  'Trastear con hardware',
  'Leer sobre arquitectura de computadores',
];

export const perfiles: Perfil[] = [
  {
    red: 'GitHub',
    handle: 'eirikrrrr',
    url: 'https://github.com/eirikrrrr',
  },
  {
    red: 'LinkedIn',
    handle: 'Erick Alejandro Graterol',
    url: 'https://www.linkedin.com/in/erick-alejandro-graterol-14a962266/',
  },
  {
    red: 'Steam',
    handle: 'ErickOfRebellion',
    url: 'https://steamcommunity.com/id/ErickOfRebellion/',
  },
  {
    red: 'Discord',
    handle: 'ErickOfRebellion',
    url: 'https://discord.com/users/1094633842020716635',
  },
  {
    red: 'Spotify',
    handle: 'eirikrrrr',
    url: 'https://open.spotify.com/user/31tiue63gkbniknuiaukiubtncdy',
  },
];

export const introIntereses =
  'Contratar a alguien que no conoces siempre implica cierta confianza. Aquí tienes el resto de mi presencia en internet, por si ayuda a conocerme un poco mejor.';

// ── Variante en inglés ────────────────────────────────────────────
// Los perfiles (red, handle, URL) no se traducen: son datos compartidos.
import type { Locale } from '@/i18n';

export const aficionesEn: string[] = [
  'Video games',
  'Music',
  'Tinkering with hardware',
  'Reading about computer architecture',
];

export const introInteresesEn =
  "Hiring someone you don't know always takes a bit of trust. Here's the rest of my presence online, in case it helps you get to know me a little better.";

/** Aficiones e intro de la sección «Fuera del trabajo» en el idioma dado. */
export function getIntereses(locale: Locale) {
  return locale === 'en'
    ? { aficiones: aficionesEn, introIntereses: introInteresesEn }
    : { aficiones, introIntereses };
}
