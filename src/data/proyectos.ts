/**
 * Casos técnicos. Cada uno genera su propia página en /proyectos/[slug],
 * que es donde vive el contenido indexable del sitio.
 *
 * ⚠️ REVISAR: la narrativa está construida a partir de lo que me contaste,
 * pero los detalles de implementación son un borrador razonable, no un
 * dictado tuyo. Corrige lo que no coincida con lo que hiciste de verdad:
 * un hiring manager técnico va a preguntar por esto en la entrevista.
 */

export interface Proyecto {
  slug: string;
  titulo: string;
  tituloCorto: string;
  /** Frase de una línea para la tarjeta de la landing. */
  gancho: string;
  metrica: { valor: string; etiqueta: string };
  problema: string;
  solucion: string[];
  resultado: string[];
  tecnologias: string[];
  /** Meta description propia de la página del proyecto. */
  descripcion: string;
}

export const proyectos: Proyecto[] = [
  {
    slug: 'motor-ssh-masivo',
    titulo: 'Motor de conexión concurrente a más de 10.000 equipos de red',
    tituloCorto: 'Motor SSH masivo',
    gancho:
      'Abre miles de sesiones SSH en paralelo, extrae la información de cada equipo y aplica configuración de forma reproducible.',
    metrica: { valor: '+10.000', etiqueta: 'equipos por ejecución' },
    problema:
      'Para conocer el estado de un parque de red grande había que entrar equipo por equipo. Preguntas sencillas, como qué versión de firmware tiene cada router, qué interfaces están caídas o qué equipos conservan una configuración antigua, se convertían en días de trabajo manual de varias personas. Y cuando por fin llegaba la respuesta, ya estaba desactualizada.',
    solucion: [
      'Desarrollé en Python un motor que abre sesiones SSH concurrentes contra todo el parque en una sola ejecución. El núcleo es un pool de conexiones con un límite de concurrencia configurable. Ese límite es clave: lanzar diez mil conexiones a la vez satura tanto la máquina que ejecuta como los equipos que las reciben, así que el paralelismo se ajusta a lo que soporta la red y no a lo que permite la máquina.',
      'Lo más difícil no fue conectarse, sino gestionar bien los fallos. En un parque de ese tamaño siempre hay equipos apagados, con credenciales cambiadas, detrás de un enlace saturado o que tardan en responder. Cada conexión tiene su propio timeout y su política de reintentos, y un fallo individual nunca detiene la ejecución. El resultado final separa lo que funcionó de lo que falló, con el motivo de cada fallo.',
      'Sobre esa capa de transporte construí la extracción de datos. La salida de un comando de red está pensada para que la lea una persona, no un programa, así que una etapa de parseo la convierte en estructuras de datos homogéneas, sea cual sea el fabricante o la versión del sistema operativo.',
      'La misma base sirve para el camino contrario: aplicar configuración. Los scripts de configuración masiva reutilizan el motor para aplicar cambios con plantillas sobre parques completos. Así, el mismo cambio se aplica igual en todos los equipos y queda registro de dónde se aplicó y dónde no.',
    ],
    resultado: [
      'Consultas que llevaban días de trabajo manual se resuelven ahora en una sola ejecución desatendida.',
      'Los cambios de configuración se aplican de forma idéntica y reproducible en todo el parque.',
      'Cada ejecución genera un informe de éxitos y fallos con su causa, en lugar de dejar equipos en un estado desconocido.',
      'Se convirtió en la base sobre la que se construyeron el inventario y la generación de topología.',
    ],
    tecnologias: ['Python', 'SSH', 'Concurrencia', 'Parseo de texto', 'Plantillas de configuración'],
    descripcion:
      'Motor en Python que se conecta por SSH a más de 10.000 equipos de red en paralelo para extraer información y aplicar configuración de forma reproducible.',
  },
  {
    slug: 'inventario-red-api',
    titulo: 'Base de datos y API de inventario de red',
    tituloCorto: 'Inventario de red',
    gancho:
      'El estado real de la red, en una base de datos consultable por API en lugar de hojas de cálculo que nadie actualiza.',
    metrica: { valor: '1', etiqueta: 'fuente de verdad' },
    problema:
      'La información del parque estaba repartida entre hojas de cálculo, documentos y la memoria de quien más tiempo llevaba en el equipo. Cada fuente decía algo distinto y ninguna coincidía del todo con lo que había conectado de verdad. Sin un inventario fiable, cualquier automatización heredaba esos errores: no se puede automatizar sobre una lista de equipos que no sabes si es correcta.',
    solucion: [
      'Diseñé el modelo de datos a partir de lo que la propia red puede responder. En lugar de un inventario que alguien mantiene a mano, el esquema recoge lo que el motor de conexión masiva extrae directamente de los equipos: identificación, modelo, versión, interfaces, direccionamiento y relaciones entre dispositivos.',
      'La parte más delicada del modelo fue el histórico. Un inventario que solo guarda el estado actual responde «qué hay ahora», pero no «qué ha cambiado desde la semana pasada», que suele ser la pregunta útil cuando algo falla. Por eso el esquema conserva la evolución de cada equipo en lugar de sobrescribir su estado anterior.',
      'Encima construí una API REST que expone el inventario al resto de herramientas y personas. Eso cambió la forma de trabajar: quien necesita un dato de la red hace una petición en lugar de pedirle un archivo a un compañero, y los sistemas que usan el inventario ya no dependen de exportaciones manuales.',
      'La API se convirtió en la pieza central: la generación de topología, los scripts de configuración y las consultas del día a día leen de la misma fuente, así que ya no hay dos versiones de la verdad.',
    ],
    resultado: [
      'Un inventario que se actualiza desde la propia red, no desde la memoria de quien se acuerda de editarlo.',
      'Histórico de cambios por equipo, útil para saber qué se modificó antes de una incidencia.',
      'Acceso por API para el resto de herramientas, que dejaron de mantener sus propias copias.',
      'La base sobre la que se apoyan las demás automatizaciones del equipo.',
    ],
    tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'API REST', 'Modelado de datos'],
    descripcion:
      'Base de datos y API REST de inventario de red: una única fuente de verdad que se alimenta automáticamente desde los propios equipos.',
  },
  {
    slug: 'topologia-zabbix',
    titulo: 'Generación automática de mapas de topología en Zabbix',
    tituloCorto: 'Topología automática en Zabbix',
    gancho:
      'Los mapas de red se dibujaban a mano en Zabbix. Ahora se generan solos, ordenados y siempre al día.',
    metrica: { valor: '0', etiqueta: 'mapas dibujados a mano' },
    problema:
      'Los mapas de topología de Zabbix se construían arrastrando iconos al canvas, uno por uno. Era un proceso lento, pero el problema de fondo era peor: en cuanto la red cambiaba, el mapa dejaba de ser fiel. Durante una incidencia, un mapa desactualizado no solo no ayuda, sino que hace perder tiempo revisando enlaces que ya no existen.',
    solucion: [
      'Desarrollé una herramienta que construye los mapas a partir del estado real de la red. Toma del inventario las relaciones entre equipos, las traduce a los elementos y enlaces que entiende Zabbix y crea el mapa a través de su API.',
      'La parte más interesante fue la disposición. Colocar los nodos sin más produce una maraña ilegible, y un mapa de red solo sirve si se entiende de un vistazo. Implementé un posicionamiento que ordena los nodos según la jerarquía de la red, de modo que el mapa se lee de arriba abajo siguiendo la estructura real del parque.',
      'Como la generación es automática y reproducible, regenerar un mapa cuesta lo mismo que consultarlo. El mapa deja de ser un documento que hay que mantener y pasa a ser una vista derivada del inventario, que por definición no se desincroniza.',
    ],
    resultado: [
      'Los mapas ya no se dibujan a mano en Zabbix.',
      'Mapas legibles, con los nodos ordenados según la jerarquía real de la red.',
      'La topología se regenera desde el inventario cuando hace falta, así que no se queda desactualizada.',
      'Durante una incidencia, el mapa refleja la red que existe de verdad.',
    ],
    tecnologias: ['Python', 'API de Zabbix', 'Algoritmos de disposición', 'Grafos'],
    descripcion:
      'Herramienta que genera automáticamente los mapas de topología de red en Zabbix, ordenados por jerarquía y siempre sincronizados con el inventario.',
  },
  {
    slug: 'bots-slack-discord',
    titulo: 'Bots de Slack y Discord conectados a sistemas internos',
    tituloCorto: 'Bots de Slack y Discord',
    gancho:
      'La información y las acciones de las herramientas internas, disponibles en el chat donde ya trabaja el equipo.',
    metrica: { valor: '2', etiqueta: 'plataformas de chat' },
    problema:
      'Las herramientas internas resolvían el problema técnico, pero no el humano: para obtener un dato había que abrir una terminal, recordar el comando o entrar en un panel que solo unos pocos sabían usar. La información existía, pero no circulaba, y las mismas preguntas acababan siempre en las mismas dos o tres personas.',
    solucion: [
      'Desarrollé bots para Slack y Discord que exponen esas herramientas como comandos de chat. El equipo pregunta en el canal y el bot responde con el dato ya formateado, sin que nadie tenga que aprender a usar la herramienta que hay detrás.',
      'La lógica de negocio no está en el bot. Los bots son una capa de presentación ligera sobre las mismas APIs internas que usa el resto de sistemas. Así no se duplican reglas y añadir una plataforma de chat nueva consiste en escribir un adaptador, no en rehacerlo todo.',
      'Las dos plataformas se parecen menos de lo que aparentan: Slack y Discord difieren en el modelo de comandos, en el formato de los mensajes enriquecidos y en el tamaño máximo de las respuestas. Por eso la capa común genera un resultado neutro y cada adaptador lo traduce al formato de su plataforma.',
      'El control de acceso requiere especial cuidado: un bot que ejecuta acciones sobre sistemas internos desde un chat es una nueva superficie de ataque. Las operaciones de consulta y las de modificación están separadas, y estas últimas comprueban quién las solicita antes de ejecutarse.',
    ],
    resultado: [
      'La información interna dejó de estar encerrada en herramientas que solo usaban unas pocas personas.',
      'Las consultas rutinarias se resuelven en el propio canal, sin interrumpir a nadie.',
      'Una única base de lógica para las dos plataformas: un comando nuevo funciona en ambas.',
      'Las acciones sensibles están separadas de las consultas y verifican quién las solicita.',
    ],
    tecnologias: ['Python', 'Slack API', 'Discord API', 'APIs REST', 'Webhooks'],
    descripcion:
      'Bots de Slack y Discord que exponen herramientas y datos internos como comandos de chat, sobre una capa común de lógica y con control de acceso en las acciones sensibles.',
  },
];

export const proyectosPorSlug = new Map(proyectos.map((p) => [p.slug, p]));

// ─────────────────────────────────────────────────────────────────
// Variante en inglés. Mantiene los `slug` y las métricas numéricas
// (compartidas entre idiomas) y traduce títulos, prosa y etiquetas.
// ─────────────────────────────────────────────────────────────────
import type { Locale } from '@/i18n';

export const proyectosEn: Proyecto[] = [
  {
    slug: 'motor-ssh-masivo',
    titulo: 'Concurrent connection engine for 10,000+ network devices',
    tituloCorto: 'Mass SSH engine',
    gancho:
      'Opens thousands of SSH sessions in parallel, extracts information from each device and applies configuration reproducibly.',
    metrica: { valor: '+10,000', etiqueta: 'devices per run' },
    problema:
      'To know the state of a large network fleet, you had to log into device after device. Simple questions — which firmware each router runs, which interfaces are down, which devices still carry an old configuration — turned into days of manual work for several people. And by the time the answer finally arrived, it was already out of date.',
    solucion: [
      'I built an engine in Python that opens concurrent SSH sessions against the whole fleet in a single run. At its core is a connection pool with a configurable concurrency limit. That limit is key: firing ten thousand connections at once saturates both the machine running them and the devices receiving them, so parallelism is tuned to what the network can take, not to what the machine allows.',
      "The hard part wasn't connecting — it was handling failure well. In a fleet that size there are always devices powered off, with changed credentials, behind a saturated link, or slow to respond. Each connection has its own timeout and retry policy, and an individual failure never stops the run. The final result separates what worked from what failed, with the reason for each failure.",
      'On top of that transport layer I built the data extraction. The output of a network command is meant to be read by a person, not a program, so a parsing stage turns it into uniform data structures, whatever the vendor or operating-system version.',
      "The same foundation serves the opposite direction: applying configuration. The mass-configuration scripts reuse the engine to apply templated changes across entire fleets. That way the same change is applied identically on every device, with a record of where it was applied and where it wasn't.",
    ],
    resultado: [
      'Queries that took days of manual work now resolve in a single unattended run.',
      'Configuration changes are applied identically and reproducibly across the whole fleet.',
      'Every run produces a report of successes and failures with their cause, instead of leaving devices in an unknown state.',
      'It became the foundation on which the inventory and topology generation were built.',
    ],
    tecnologias: ['Python', 'SSH', 'Concurrency', 'Text parsing', 'Configuration templates'],
    descripcion:
      'Python engine that connects via SSH to more than 10,000 network devices in parallel to extract information and apply configuration reproducibly.',
  },
  {
    slug: 'inventario-red-api',
    titulo: 'Network inventory database and API',
    tituloCorto: 'Network inventory',
    gancho:
      'The real state of the network in a database queryable through an API, instead of spreadsheets nobody keeps up to date.',
    metrica: { valor: '1', etiqueta: 'source of truth' },
    problema:
      "Information about the fleet was scattered across spreadsheets, documents and the memory of whoever had been on the team longest. Each source said something different and none quite matched what was actually connected. Without a reliable inventory, any automation inherited those errors: you can't automate over a list of devices you're not sure is correct.",
    solucion: [
      'I designed the data model around what the network itself can answer. Instead of an inventory someone maintains by hand, the schema captures what the mass-connection engine extracts straight from the devices: identification, model, version, interfaces, addressing and the relationships between devices.',
      "The trickiest part of the model was history. An inventory that only stores the current state answers «what's there now» but not «what changed since last week», which is usually the useful question when something breaks. So the schema preserves each device's evolution instead of overwriting its previous state.",
      'On top I built a REST API that exposes the inventory to the rest of the tools and people. That changed how the team works: whoever needs a network fact makes a request instead of asking a colleague for a file, and the systems that use the inventory no longer depend on manual exports.',
      'The API became the central piece: topology generation, the configuration scripts and the day-to-day queries all read from the same source, so there are no longer two versions of the truth.',
    ],
    resultado: [
      'An inventory that updates from the network itself, not from the memory of whoever remembers to edit it.',
      'Change history per device, useful for knowing what was modified before an incident.',
      'API access for the rest of the tools, which stopped keeping their own copies.',
      "The base the team's other automations rely on.",
    ],
    tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'REST API', 'Data modeling'],
    descripcion:
      'Network inventory database and REST API: a single source of truth fed automatically from the devices themselves.',
  },
  {
    slug: 'topologia-zabbix',
    titulo: 'Automatic topology-map generation in Zabbix',
    tituloCorto: 'Automatic topology in Zabbix',
    gancho:
      'Network maps used to be drawn by hand in Zabbix. Now they generate themselves — tidy and always up to date.',
    metrica: { valor: '0', etiqueta: 'maps drawn by hand' },
    problema:
      "Zabbix topology maps were built by dragging icons onto the canvas, one by one. It was slow, but the deeper problem was worse: the moment the network changed, the map stopped being accurate. During an incident, an outdated map doesn't just fail to help — it wastes time on links that no longer exist.",
    solucion: [
      'I built a tool that constructs the maps from the real state of the network. It takes the relationships between devices from the inventory, translates them into the elements and links Zabbix understands, and creates the map through its API.',
      'The most interesting part was the layout. Placing nodes with no order produces an unreadable tangle, and a network map is only useful if you can grasp it at a glance. I implemented a positioning that orders nodes by the network hierarchy, so the map reads top to bottom following the fleet\'s real structure.',
      "Because generation is automatic and reproducible, regenerating a map costs the same as looking one up. The map stops being a document you have to maintain and becomes a view derived from the inventory, which by definition can't drift out of sync.",
    ],
    resultado: [
      'Maps are no longer drawn by hand in Zabbix.',
      "Readable maps, with nodes ordered by the network's real hierarchy.",
      "The topology regenerates from the inventory when needed, so it doesn't go stale.",
      'During an incident, the map reflects the network that actually exists.',
    ],
    tecnologias: ['Python', 'Zabbix API', 'Layout algorithms', 'Graphs'],
    descripcion:
      'Tool that automatically generates network topology maps in Zabbix, ordered by hierarchy and always in sync with the inventory.',
  },
  {
    slug: 'bots-slack-discord',
    titulo: 'Slack and Discord bots connected to internal systems',
    tituloCorto: 'Slack & Discord bots',
    gancho:
      'The information and actions of the internal tools, available in the chat where the team already works.',
    metrica: { valor: '2', etiqueta: 'chat platforms' },
    problema:
      'The internal tools solved the technical problem but not the human one: to get a fact you had to open a terminal, remember the command or enter a dashboard only a few knew how to use. The information existed, but it didn\'t circulate, and the same questions always ended up with the same two or three people.',
    solucion: [
      'I built bots for Slack and Discord that expose those tools as chat commands. The team asks in the channel and the bot answers with the fact already formatted, without anyone having to learn the tool behind it.',
      "The business logic doesn't live in the bot. The bots are a thin presentation layer over the same internal APIs the rest of the systems use. That way rules aren't duplicated, and adding a new chat platform means writing an adapter, not rebuilding everything.",
      'The two platforms are less alike than they look: Slack and Discord differ in their command model, in the format of rich messages and in the maximum response size. So the common layer produces a neutral result and each adapter translates it into its platform\'s format.',
      "Access control needs special care: a bot that runs actions on internal systems from a chat is a new attack surface. Read operations and modifying operations are separated, and the latter check who's requesting them before running.",
    ],
    resultado: [
      'Internal information stopped being locked inside tools only a few people used.',
      'Routine queries get resolved in the channel itself, without interrupting anyone.',
      'A single logic base for both platforms: a new command works on both.',
      "Sensitive actions are separated from queries and verify who's requesting them.",
    ],
    tecnologias: ['Python', 'Slack API', 'Discord API', 'REST APIs', 'Webhooks'],
    descripcion:
      'Slack and Discord bots that expose internal tools and data as chat commands, over a shared logic layer and with access control on sensitive actions.',
  },
];

/** Casos técnicos en el idioma dado. */
export function getProyectos(locale: Locale): Proyecto[] {
  return locale === 'en' ? proyectosEn : proyectos;
}

/** Un caso técnico por su slug, en el idioma dado. */
export function getProyecto(slug: string, locale: Locale): Proyecto | undefined {
  return getProyectos(locale).find((p) => p.slug === slug);
}

/**
 * Proyectos personales: lo que construyo fuera del trabajo. No tienen página
 * propia; cada uno enlaza a su web o a su repositorio.
 */
export interface ProyectoPersonal {
  nombre: string;
  /** Una línea: qué es. */
  resumen: string;
  /** Qué hace y qué tiene de interesante, en dos o tres frases. */
  descripcion: string;
  tecnologias: string[];
  estado: string;
  enlaces: { texto: string; url: string }[];
}

export const proyectosPersonalesEn: ProyectoPersonal[] = [
  {
    nombre: 'visual-tracert',
    resumen: 'A web platform for learning networking by breaking and fixing real labs.',
    descripcion:
      "Each challenge is a real network with a fault you have to find and fix from the devices' CLI. It includes machines with Linux containers, MikroTik RouterOS and Nokia SR Linux, guides with diagrams, review questions, an XP-based leaderboard and a teacher dashboard. It runs in the browser, with nothing to install.",
    tecnologias: ['React', 'TypeScript', 'Docker', 'RouterOS', 'SR Linux'],
    estado: 'Alpha · online',
    enlaces: [{ texto: 'visualtracert.online', url: 'https://visualtracert.online/' }],
  },
  {
    nombre: 'Wingox',
    resumen: 'A modern alternative to WinBox for managing MikroTik routers.',
    descripcion:
      "A cross-platform desktop app that connects to RouterOS through its official APIs (REST and the binary API). Its main novelty is managing routers on other networks through a proxy or an SSH jump — something WinBox can't do.",
    tecnologias: ['Tauri', 'Rust', 'React', 'TypeScript', 'RouterOS API'],
    estado: 'In development',
    enlaces: [{ texto: 'github.com/eirikrrrr/Wingox', url: 'https://github.com/eirikrrrr/Wingox' }],
  },
  {
    nombre: 'Anime TV',
    resumen: "A desktop anime player that shows your friends what you're watching.",
    descripcion:
      'It searches the AniList catalog, orders episodes by your preferred languages and streams them with an embedded mpv. It supports Stremio addons and Torznab and RSS sources, and updates your Discord profile with the series and episode you are watching.',
    tecnologias: ['Tauri', 'Rust', 'React', 'TypeScript', 'mpv'],
    estado: 'Alpha · Windows',
    enlaces: [{ texto: 'github.com/eirikrrrr/ani-tv', url: 'https://github.com/eirikrrrr/ani-tv' }],
  },
];

/** Proyectos personales en el idioma dado. */
export function getProyectosPersonales(locale: Locale): ProyectoPersonal[] {
  return locale === 'en' ? proyectosPersonalesEn : proyectosPersonales;
}

export const proyectosPersonales: ProyectoPersonal[] = [
  {
    nombre: 'visual-tracert',
    resumen: 'Plataforma web para aprender redes rompiendo y arreglando laboratorios reales.',
    descripcion:
      'Cada reto es una red real con una avería que hay que encontrar y resolver desde la CLI de los equipos. Incluye máquinas con contenedores Linux, MikroTik RouterOS y Nokia SR Linux, guías con diagramas, preguntas de repaso, ranking con experiencia y un panel para profesores. Funciona en el navegador, sin instalar nada.',
    tecnologias: ['React', 'TypeScript', 'Docker', 'RouterOS', 'SR Linux'],
    estado: 'Alpha · en línea',
    enlaces: [{ texto: 'visualtracert.online', url: 'https://visualtracert.online/' }],
  },
  {
    nombre: 'Wingox',
    resumen: 'Alternativa moderna a WinBox para gestionar routers MikroTik.',
    descripcion:
      'Aplicación de escritorio multiplataforma que se conecta a RouterOS mediante sus APIs oficiales (REST y API binaria). Su principal novedad es poder gestionar routers de otras redes a través de un proxy o de un salto SSH, algo que WinBox no permite.',
    tecnologias: ['Tauri', 'Rust', 'React', 'TypeScript', 'RouterOS API'],
    estado: 'En desarrollo',
    enlaces: [{ texto: 'github.com/eirikrrrr/Wingox', url: 'https://github.com/eirikrrrr/Wingox' }],
  },
  {
    nombre: 'Anime TV',
    resumen: 'Reproductor de anime de escritorio que muestra a tus amigos qué estás viendo.',
    descripcion:
      'Busca en el catálogo de AniList, ordena los episodios según tus idiomas preferidos y los reproduce por streaming con mpv integrado. Es compatible con addons de Stremio y fuentes Torznab y RSS, y actualiza tu perfil de Discord con la serie y el episodio que estás viendo.',
    tecnologias: ['Tauri', 'Rust', 'React', 'TypeScript', 'mpv'],
    estado: 'Alpha · Windows',
    enlaces: [{ texto: 'github.com/eirikrrrr/ani-tv', url: 'https://github.com/eirikrrrr/ani-tv' }],
  },
];
