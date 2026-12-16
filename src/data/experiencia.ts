/**
 * Trayectoria profesional, de más reciente a más antigua.
 *
 * ⚠️ REVISAR: los años son una inferencia a partir de las duraciones que
 * indicaste (2 años configurando + 2 años programando). Ajusta `periodo` y
 * `desde`/`hasta` a las fechas reales; es el único sitio donde hay que tocarlos.
 */

export interface Puesto {
  cargo: string;
  empresa: string;
  ubicacion: string;
  periodo: string;
  desde: string; // ISO, para el JSON-LD
  hasta: string | null; // null = actualidad
  resumen: string;
  logros: string[];
  tecnologias: string[];
}

export const experiencia: Puesto[] = [
  {
    cargo: 'Desarrollador de Automatizaciones Internas',
    empresa: 'Somos Networking S.A',
    ubicacion: 'Remoto',
    periodo: '2025 — Actualidad',
    desde: '2025-01',
    hasta: null,
    resumen:
      'Desarrollo las herramientas internas que automatizan el trabajo que el equipo de red hacía a mano.',
    logros: [
      'Desarrollé un motor de conexión concurrente que opera por SSH sobre más de 10.000 equipos de red en una sola ejecución.',
      'Diseñé e implementé la base de datos y la API de inventario de red, que reúnen en una única fuente consultable información que antes estaba dispersa.',
      'Automaticé la generación de los mapas de topología en Zabbix, que antes se dibujaban a mano.',
      'Escribí scripts de configuración masiva que aplican el mismo cambio, de forma reproducible, sobre parques completos de equipos.',
    ],
    tecnologias: ['Python', 'SSH', 'FastAPI', 'PostgreSQL', 'Zabbix', 'Go'],
  },
  {
    cargo: 'Desarrollador Freelance',
    empresa: 'Clientes independientes',
    ubicacion: 'Colombia · Remoto',
    periodo: '2024 — 2025 · 1 año',
    desde: '2024-01',
    hasta: '2025-01',
    resumen:
      'Desarrollé herramientas internas, bots y servicios backend para clientes del sector de las telecomunicaciones y las redes.',
    logros: [
      'Construí APIs y servicios de datos a medida, desde el diseño de la base de datos hasta el despliegue.',
      'Desarrollé bots de Slack y Discord conectados a los sistemas internos de cada cliente.',
      'Automaticé tareas de operación que antes se hacían equipo por equipo.',
      'Trabajé directamente con cada cliente: toma de requisitos, entregas e iteraciones sin intermediarios.',
    ],
    tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'Go', 'Slack API', 'Discord API'],
  },
  {
    cargo: 'Configurador de dispositivos de red',
    empresa: 'Somos Networking S.A',
    ubicacion: 'Presencial',
    periodo: '2022 — 2024 · 2 años',
    desde: '2022-01',
    hasta: '2024-01',
    resumen:
      'Configuré y administré infraestructura de red: routers, switches, servidores y equipos de cliente.',
    logros: [
      'Configuré y puse en marcha routers, switches, servidores y estaciones de trabajo con equipos MikroTik, Cisco y Juniper.',
      'Implementé y mantuve firewalls y enrutamiento dinámico con OSPF.',
      'Administré y diagnostiqué equipos de red en producción.',
      'De esta etapa viene el criterio con el que hoy automatizo: conozco los puntos débiles del trabajo manual porque lo hice durante años.',
    ],
    tecnologias: ['MikroTik', 'Cisco', 'Juniper', 'OSPF', 'Firewalls', 'Servidores'],
  },
];

/** Métricas del hero. Ajusta los números si no cuadran. */
export const metricas = [
  { valor: '2', unidad: 'años', etiqueta: 'desarrollando automatización de redes' },
  { valor: '+10K', unidad: 'equipos', etiqueta: 'gestionados desde código' },
  { valor: '+10', unidad: 'servicios', etiqueta: 'en producción' },
] as const;

// ── Variante en inglés ────────────────────────────────────────────
import type { Locale } from '@/i18n';

export const experienciaEn: Puesto[] = [
  {
    cargo: 'Internal Automation Developer',
    empresa: 'Somos Networking S.A',
    ubicacion: 'Colombia · Remote',
    periodo: '2025 — Present',
    desde: '2025-01',
    hasta: null,
    resumen:
      'I build the internal tools that automate the work the network team used to do by hand.',
    logros: [
      'Built a concurrent connection engine able to operate over more than 10,000 network devices via SSH in a single run.',
      'Designed and implemented the network inventory database and API, turning scattered information into a single queryable source of truth.',
      'Automated topology-map generation in Zabbix, eliminating manual drawing on the canvas.',
      'Wrote mass-configuration scripts that apply the same change reproducibly across entire fleets of equipment.',
    ],
    tecnologias: ['Python', 'SSH', 'FastAPI', 'PostgreSQL', 'Zabbix', 'Go'],
  },
  {
    cargo: 'Freelance Developer',
    empresa: 'Independent clients',
    ubicacion: 'Colombia · Remote',
    periodo: '2024 — 2025 · 1 year',
    desde: '2024-01',
    hasta: '2025-01',
    resumen:
      'I built internal tools, bots and backend services for clients in the telecom and networking sector.',
    logros: [
      'Built custom APIs and data services, from database modeling to deployment.',
      "Developed Slack and Discord bots connected to clients' internal systems.",
      'Automated operational tasks that were previously done device by device.',
      'Direct client contact: requirements gathering, delivery and iteration with no middlemen.',
    ],
    tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'Go', 'Slack API', 'Discord API'],
  },
  {
    cargo: 'Network Device Configurator',
    empresa: 'Somos Networking S.A',
    ubicacion: 'On-site',
    periodo: '2022 — 2024 · 2 years',
    desde: '2022-01',
    hasta: '2024-01',
    resumen:
      'I configured and managed network infrastructure: routers, switches, servers and customer equipment.',
    logros: [
      'Configuration and commissioning of routers, switches, servers and workstations on MikroTik, Cisco and Juniper equipment.',
      'Implemented and maintained firewall services and dynamic routing with OSPF.',
      'Administration and troubleshooting of network devices in production.',
      'This stage shaped the judgment I bring to automation today: I know exactly what hurts, because I did it by hand.',
    ],
    tecnologias: ['MikroTik', 'Cisco', 'Juniper', 'OSPF', 'Firewalls', 'Servers'],
  },
];

export const metricasEn = [
  { valor: '2', unidad: 'years', etiqueta: 'building network automation' },
  { valor: '+10K', unidad: 'devices', etiqueta: 'managed from code' },
  { valor: '+10', unidad: 'services', etiqueta: 'in production' },
] as const;

/** Trayectoria en el idioma dado. */
export function getExperiencia(locale: Locale): Puesto[] {
  return locale === 'en' ? experienciaEn : experiencia;
}

/** Métricas del hero en el idioma dado. */
export function getMetricas(locale: Locale) {
  return locale === 'en' ? metricasEn : metricas;
}
