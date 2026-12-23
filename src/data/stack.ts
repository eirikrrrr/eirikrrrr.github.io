/** Stack técnico agrupado por categoría. */

export interface GrupoStack {
  categoria: string;
  items: string[];
}

export const stack: GrupoStack[] = [
  {
    categoria: 'Lenguajes',
    items: ['Python', 'Go', 'JavaScript'],
  },
  {
    categoria: 'Backend y APIs',
    items: ['FastAPI', 'Django', 'APIs REST'],
  },
  {
    categoria: 'Bases de datos',
    items: ['PostgreSQL', 'MariaDB', 'SQLite'],
  },
  {
    categoria: 'Fabricantes',
    items: ['MikroTik', 'Cisco', 'Juniper'],
  },
  {
    categoria: 'Redes y operaciones',
    items: ['SSH masivo', 'OSPF', 'Firewalls', 'Routers y switches', 'Zabbix'],
  },
  {
    categoria: 'Frontend',
    items: ['HTML', 'CSS'],
  },
  {
    categoria: 'IA y herramientas',
    items: ['Claude Code', 'Opencode', 'Agentes de IA', 'Git'],
  },
];

/** Los tres bloques de especialidad del inicio de la página. */
export const especialidades = [
  {
    titulo: 'Automatización de redes',
    descripcion:
      'Conexión masiva por SSH, extracción de información, configuración reproducible sobre parques completos y una monitorización que se mantiene sola.',
    items: ['Python', 'SSH concurrente', 'MikroTik', 'Cisco', 'Juniper', 'Zabbix'],
  },
  {
    titulo: 'Backend y APIs',
    descripcion:
      'Servicios y bases de datos que convierten información dispersa en datos consultables, desde el diseño del esquema hasta el endpoint en producción.',
    items: ['FastAPI', 'Django', 'PostgreSQL', 'MariaDB', 'Go'],
  },
  {
    titulo: 'Agentes de IA',
    descripcion:
      'Integro modelos de lenguaje en flujos de operación reales, con acceso a herramientas y datos internos, no en demos aisladas.',
    items: ['LLMs', 'Claude Code', 'Opencode', 'Automatización'],
  },
] as const;

// ── Variante en inglés ────────────────────────────────────────────
import type { Locale } from '@/i18n';

export const stackEn: GrupoStack[] = [
  { categoria: 'Languages', items: ['Python', 'Go', 'JavaScript'] },
  { categoria: 'Backend & APIs', items: ['FastAPI', 'Django', 'REST APIs'] },
  { categoria: 'Databases', items: ['PostgreSQL', 'MariaDB', 'SQLite'] },
  { categoria: 'Vendors', items: ['MikroTik', 'Cisco', 'Juniper'] },
  {
    categoria: 'Networking & ops',
    items: ['Mass SSH', 'OSPF', 'Firewalls', 'Routers & switches', 'Zabbix'],
  },
  { categoria: 'Frontend', items: ['HTML', 'CSS'] },
  { categoria: 'AI & tooling', items: ['Claude Code', 'Opencode', 'AI agents', 'Git'] },
];

export const especialidadesEn = [
  {
    titulo: 'Network automation',
    descripcion:
      'Mass SSH, information extraction, reproducible configuration across entire fleets, and monitoring that keeps itself up to date.',
    items: ['Python', 'Concurrent SSH', 'MikroTik', 'Cisco', 'Juniper', 'Zabbix'],
  },
  {
    titulo: 'Backend & APIs',
    descripcion:
      'Services and databases that turn scattered information into queryable data, from schema design to the production endpoint.',
    items: ['FastAPI', 'Django', 'PostgreSQL', 'MariaDB', 'Go'],
  },
  {
    titulo: 'AI agents',
    descripcion:
      'I embed language models into real operations workflows, with access to internal tools and data — not in isolated demos.',
    items: ['LLMs', 'Claude Code', 'Opencode', 'Automation'],
  },
] as const;

/** Stack técnico en el idioma dado. */
export function getStack(locale: Locale): GrupoStack[] {
  return locale === 'en' ? stackEn : stack;
}

/** Bloques de especialidad en el idioma dado. */
export function getEspecialidades(locale: Locale) {
  return locale === 'en' ? especialidadesEn : especialidades;
}
