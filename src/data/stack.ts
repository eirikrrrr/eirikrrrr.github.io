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
    items: ['FastAPI', 'Django', 'PostgreSQL', 'Go'],
  },
  {
    titulo: 'Agentes de IA',
    descripcion:
      'Integro modelos de lenguaje en flujos de operación reales, con acceso a herramientas y datos internos, no en demos aisladas.',
    items: ['LLMs', 'Claude Code', 'Opencode', 'Automatización'],
  },
] as const;
