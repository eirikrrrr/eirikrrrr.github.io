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
