/**
 * Datos personales y de contacto.
 * Este archivo es la única fuente de verdad: lo consumen la landing,
 * el CV y los datos estructurados JSON-LD.
 */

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
    'Desarrollador de automatización de redes con cuatro años de experiencia: dos configurando y administrando routers, switches, servidores, firewalls y OSPF en equipos MikroTik, Cisco y Juniper, y dos desarrollando el software que automatiza ese trabajo.',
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
