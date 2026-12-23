/**
 * Datos personales y de contacto.
 * Este archivo es la única fuente de verdad: lo consumen la landing,
 * el CV y los datos estructurados JSON-LD.
 */

import type { Locale } from '@/i18n';
import { localizePath } from '@/i18n';
import { ui } from '@/i18n/ui';

export const perfil = {
  nombre: 'Erick Alejandro Graterol',
  nombreCorto: 'Erick Graterol',
  rol: 'Network Automation & AI Engineer',
  // Aparece bajo el nombre en el hero y en la cabecera del CV.
  subtitulo: 'Automatización de redes · Python · Go · APIs',

  // Una línea. Es lo primero que lee un reclutador.
  claim:
    'Desarrollo herramientas que configuran, inventarían y monitorizan miles de equipos de red, sin tener que entrar a cada uno por consola.',

  // Párrafo de presentación (sección «Sobre mí» y resumen del CV).
  presentacion: [
    'Empecé en una operadora configurando a mano routers, switches y servidores, desplegando firewalls y OSPF equipo por equipo. Después de dos años me di cuenta de que gran parte de ese trabajo era repetitivo, así que aprendí a programar para automatizarlo.',
    'Hoy me dedico a construir las herramientas que hacen ese trabajo por sí solas: software que se conecta a más de diez mil equipos a la vez, recoge la información necesaria, la guarda en una base de datos consultable por API y mantiene la topología actualizada en el sistema de monitorización. Trabajo sobre todo con Python y Go, y últimamente con agentes de IA aplicados a la operación de red.',
    'No tengo formación universitaria. Todo lo que sé lo he aprendido resolviendo problemas reales en producción, con redes que no podían dejar de funcionar.',
  ],

  // Resumen del CV. Tiene que sostenerse solo, sin el contexto de la web.
  resumenCv: [
    'Desarrollador de automatización de redes con cuatro años en redes, dos de ellos automatizando: primero configuré y administré routers, switches, servidores, firewalls y OSPF en equipos MikroTik, Cisco y Juniper, y después pasé a desarrollar el software que automatiza ese trabajo.',
    'Me especializo en herramientas de operación a gran escala: conexión concurrente por SSH a más de diez mil equipos, inventarios de red que se alimentan de los propios dispositivos y se consultan por API, y generación automática de topología en el sistema de monitorización. Trabajo principalmente con Python y Go. Autodidacta: he aprendido resolviendo problemas reales en producción.',
  ],

  // ── Datos personales ──────────────────────────────────────────
  edad: 23, // ← actualizar cada año
  nacionalidad: 'Venezolana',
  permiso: 'Permiso de residencia y trabajo en España (TIE/NIE)',

  // ── Ubicación y disponibilidad ────────────────────────────────
  ubicacion: 'Valencia, España',
  ubicacionCorta: 'Valencia',
  pais: 'ES',
  disponibilidad: 'Disponible para incorporación',
  modalidad: 'Remoto o híbrido',
  idiomas: [
    { idioma: 'Español', nivel: 'Nativo' },
    { idioma: 'Inglés', nivel: 'B1 — intermedio' },
  ],
  formacion: 'Autodidacta, sin titulación universitaria',
  // Puestos a los que optas. Los usa llms.txt para que los agentes de IA
  // sepan con qué ofertas encajas.
  puestosObjetivo: [
    'Network Automation Engineer',
    'NetDevOps Engineer',
    'Desarrollador Python (redes / infraestructura)',
    'Desarrollador backend (Python, Go)',
  ],

  // ── Contacto ──────────────────────────────────────────────────
  email: 'erickgraterolbarico@gmail.com',
  linkedin: 'https://www.linkedin.com/in/erick-alejandro-graterol-14a962266/',
  github: 'https://github.com/eirikrrrr',

  // ── SEO ───────────────────────────────────────────────────────
  sitio: 'https://eirikrrrr.github.io',
  cvPdf: '/cv-erick-graterol.pdf',
  descripcion:
    'Erick Graterol, Network Automation & AI Engineer en Valencia. Automatizo infraestructura de red con Python y Go: SSH a gran escala, inventarios, APIs y monitorización sobre MikroTik, Cisco y Juniper.',

  // Alimenta `knowsAbout` en el JSON-LD: le dice a Google de qué eres experto.
  temas: [
    'Automatización de redes',
    'Python',
    'Go',
    'SSH',
    'FastAPI',
    'Django',
    'PostgreSQL',
    'Zabbix',
    'OSPF',
    'Firewalls',
    'MikroTik',
    'Cisco',
    'Juniper',
    'APIs REST',
    'Agentes de IA',
  ],
} as const;

export const navegacion = [
  { href: '/#experiencia', texto: 'Experiencia' },
  { href: '/#proyectos', texto: 'Proyectos' },
  { href: '/#stack', texto: 'Stack' },
  { href: '/#sobre-mi', texto: 'Sobre mí' },
  { href: '/#perfiles', texto: 'Perfiles' },
  { href: '/cv', texto: 'CV' },
] as const;

// ─────────────────────────────────────────────────────────────────
// Variante en inglés. Solo sobrescribe los campos con prosa; los datos
// estructurales (email, enlaces, fechas, números, PDF base) se heredan de
// `perfil` por spread. El PDF apunta a la versión en inglés del CV.
// ─────────────────────────────────────────────────────────────────
export const perfilEn = {
  ...perfil,
  subtitulo: 'Network automation · Python · Go · APIs',
  claim:
    'I build tools that configure, inventory and monitor thousands of network devices, without logging into each one by console.',
  presentacion: [
    'I started at a telecom operator configuring routers, switches and servers by hand, deploying firewalls and OSPF device by device. After two years I realised that much of that work was repetitive, so I learned to program in order to automate it.',
    'Today I build the tools that do that work on their own: software that connects to more than ten thousand devices at once, collects the information it needs, stores it in a database queryable through an API, and keeps the topology up to date in the monitoring system. I work mainly with Python and Go, and lately with AI agents applied to network operations.',
    "I don't have a university degree. Everything I know I've learned by solving real problems in production, on networks that couldn't afford to go down.",
  ],
  resumenCv: [
    'Network automation developer with four years in networking, two of them in automation: I first configured and managed routers, switches, servers, firewalls and OSPF on MikroTik, Cisco and Juniper equipment, then moved on to building the software that automates that work.',
    "Specialised in large-scale operations tooling: concurrent SSH to more than ten thousand devices, network inventories fed directly from the devices themselves and exposed through an API, and automatic topology generation in the monitoring system. I work mainly with Python and Go. Self-taught: I've learned everything by solving problems in production.",
  ],
  nacionalidad: 'Venezuelan',
  ubicacion: 'Valencia, Spain',
  permiso: 'Residence and work permit in Spain (TIE/NIE)',
  disponibilidad: 'Available to start',
  modalidad: 'Remote or hybrid',
  idiomas: [
    { idioma: 'Spanish', nivel: 'Native' },
    { idioma: 'English', nivel: 'B1 — intermediate' },
  ],
  formacion: 'Self-taught, no university degree',
  puestosObjetivo: [
    'Network Automation Engineer',
    'NetDevOps Engineer',
    'Python Developer (networking / infrastructure)',
    'Backend Developer (Python, Go)',
  ],
  cvPdf: '/cv-erick-graterol-en.pdf',
  descripcion:
    'Erick Graterol, Network Automation & AI Engineer in Valencia. I automate network infrastructure with Python and Go: large-scale SSH, inventories, APIs and monitoring over MikroTik, Cisco and Juniper.',
  temas: [
    'Network automation',
    'Python',
    'Go',
    'SSH',
    'FastAPI',
    'Django',
    'PostgreSQL',
    'Zabbix',
    'OSPF',
    'Firewalls',
    'MikroTik',
    'Cisco',
    'Juniper',
    'REST APIs',
    'AI agents',
  ],
};

/** Datos de perfil para el idioma dado. */
export function getPerfil(locale: Locale) {
  return locale === 'en' ? perfilEn : perfil;
}

/** Navegación con rutas prefijadas y etiquetas en el idioma dado. */
export function getNavegacion(locale: Locale) {
  const t = ui[locale].nav;
  return [
    { href: localizePath('/#experiencia', locale), texto: t.experiencia },
    { href: localizePath('/#proyectos', locale), texto: t.proyectos },
    { href: localizePath('/#stack', locale), texto: t.stack },
    { href: localizePath('/#sobre-mi', locale), texto: t.sobreMi },
    { href: localizePath('/#perfiles', locale), texto: t.perfiles },
    { href: localizePath('/cv', locale), texto: t.cv },
  ];
}
