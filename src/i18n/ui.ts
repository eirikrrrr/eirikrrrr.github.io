/**
 * Cadenas de interfaz (chrome del sitio) por idioma: botones, títulos de
 * sección, etiquetas, migas de pan, 404… El contenido sustantivo (CV,
 * proyectos) vive en `src/data` con su propia variante en inglés.
 *
 * Acceso: `ui[locale].seccion.clave`.
 */

export const ui = {
  es: {
    nav: {
      experiencia: 'Experiencia',
      proyectos: 'Proyectos',
      stack: 'Stack',
      sobreMi: 'Sobre mí',
      perfiles: 'Perfiles',
      cv: 'CV',
    },
    header: { contacto: 'Contactar' },
    skip: 'Saltar al contenido',
    lang: { switchAria: 'Cambiar a inglés' },
    hero: { hablemos: 'Hablemos', verCv: 'Ver currículum' },
    especialidades: {
      eyebrow: 'Qué hago',
      titulo: 'Core',
      intro:
        'Vengo de operar la red y ahora la programo. Esa mezcla es lo que me permite automatizar cosas que solo se le ocurren a quien las ha hecho a mano.',
    },
    experiencia: {
      eyebrow: 'Trayectoria',
      titulo: 'De configurar la red a programarla',
      intro:
        'Dos años configurando equipos a mano y dos escribiendo el software que hace ese trabajo por sí solo.',
    },
    proyectos: {
      eyebrow: 'Proyectos',
      titulo: 'Lo que he construido',
      intro:
        'Herramientas internas de operación de red. Cada una nació de un problema concreto que costaba días de trabajo manual.',
      verCaso: 'Ver el caso →',
    },
    stack: {
      eyebrow: 'Herramientas',
      titulo: 'Stack técnico',
      intro: 'Lo que uso a diario, no todo lo que he tocado alguna vez.',
    },
    sobreMi: {
      eyebrow: 'Sobre mí',
      titulo: 'Cómo llegué hasta aquí',
      edad: 'Edad',
      nacionalidad: 'Nacionalidad',
      situacion: 'Situación laboral',
      idiomas: 'Idiomas',
      ubicacion: 'Ubicación',
      modalidad: 'Modalidad',
      anios: 'años',
    },
    perfiles: { eyebrow: 'Fuera del trabajo', titulo: 'Dónde encontrarme' },
    spotify: { eyebrow: 'Spotify', titulo: 'Lo que escucho', iframe: 'Playlist de Spotify' },
    juegos: { eyebrow: 'Steam', titulo: 'A lo que juego', intro: 'Lo que más horas se ha llevado.' },
    contacto: {
      eyebrow: 'Contacto',
      titulo: '¿Buscas a alguien que automatice vuestra red o que mantenga tus automatizaciones?',
      cuerpo:
        'Estoy abierto a incorporarme a un equipo. Si encaja lo que hago, escríbeme y te respondo.',
      enviar: 'Enviar un correo',
      descargar: 'Descargar CV en PDF',
    },
    footer: { nav: 'Pie de página' },
    cv: {
      titulo: (nombre: string, rol: string) => `Currículum — ${nombre}, ${rol}`,
      descripcion: (nombre: string, rol: string) =>
        `Currículum de ${nombre}, ${rol}: cuatro años entre operación de red y desarrollo de automatización con Python y Go.`,
      barra: 'Esta página es el currículum. También puedes descargarlo en PDF.',
      descargar: 'Descargar PDF',
      perfil: 'Perfil',
      experiencia: 'Experiencia',
      proyectos: 'Proyectos destacados',
      stack: 'Stack técnico',
      datos: 'Datos personales',
      edad: 'Edad',
      anios: 'años',
      nacionalidad: 'Nacionalidad',
      situacion: 'Situación laboral',
      idiomas: 'Idiomas',
      disponibilidad: 'Disponibilidad',
    },
    proyecto: {
      migas: 'Migas de pan',
      inicio: 'Inicio',
      proyectos: 'Proyectos',
      problema: 'El problema',
      construido: 'Qué construí',
      resultado: 'Resultado',
      interesa: '¿Te interesa cómo está resuelto por dentro? Puedo entrar en detalle.',
      hablemos: 'Hablemos',
      siguienteAria: 'Siguiente proyecto',
      siguiente: 'Siguiente proyecto',
      verlo: 'Verlo →',
    },
    e404: {
      metaTitulo: 'Página no encontrada',
      metaDesc: 'La página que buscas no existe.',
      error: 'Error 404',
      titulo: 'Esta página no existe',
      cuerpo:
        'El enlace está roto o la página se movió. Desde el inicio puedes llegar a todo lo demás.',
      inicio: 'Volver al inicio',
      cv: 'Ver el currículum',
    },
  },

  en: {
    nav: {
      experiencia: 'Experience',
      proyectos: 'Projects',
      stack: 'Stack',
      sobreMi: 'About',
      perfiles: 'Links',
      cv: 'CV',
    },
    header: { contacto: 'Get in touch' },
    skip: 'Skip to content',
    lang: { switchAria: 'Switch to Spanish' },
    hero: { hablemos: "Let's talk", verCv: 'View CV' },
    especialidades: {
      eyebrow: 'What I do',
      titulo: 'Core',
      intro:
        'I come from operating the network and now I program it. That mix is what lets me automate things that only occur to someone who has done them by hand.',
    },
    experiencia: {
      eyebrow: 'Career',
      titulo: 'From configuring the network to programming it',
      intro:
        'Two years configuring equipment by hand and two writing the software that does that work on its own.',
    },
    proyectos: {
      eyebrow: 'Projects',
      titulo: "What I've built",
      intro:
        'Internal network-operations tools. Each one came from a concrete problem that cost days of manual work.',
      verCaso: 'View the case →',
    },
    stack: {
      eyebrow: 'Tools',
      titulo: 'Tech stack',
      intro: "What I use day to day, not everything I've ever touched.",
    },
    sobreMi: {
      eyebrow: 'About',
      titulo: 'How I got here',
      edad: 'Age',
      nacionalidad: 'Nationality',
      situacion: 'Work status',
      idiomas: 'Languages',
      ubicacion: 'Location',
      modalidad: 'Work mode',
      anios: 'years',
    },
    perfiles: { eyebrow: 'Outside work', titulo: 'Where to find me' },
    spotify: { eyebrow: 'Spotify', titulo: 'What I listen to', iframe: 'Spotify playlist' },
    juegos: { eyebrow: 'Steam', titulo: 'What I play', intro: 'Where most of my hours have gone.' },
    contacto: {
      eyebrow: 'Contact',
      titulo: 'Looking for someone to automate your network or maintain your automations?',
      cuerpo:
        "I'm open to joining a team. If what I do fits, drop me a line and I'll get back to you.",
      enviar: 'Send an email',
      descargar: 'Download CV (PDF)',
    },
    footer: { nav: 'Footer' },
    cv: {
      titulo: (nombre: string, rol: string) => `Résumé — ${nombre}, ${rol}`,
      descripcion: (nombre: string, rol: string) =>
        `${nombre}'s résumé, ${rol}: four years between network operations and automation development with Python and Go.`,
      barra: 'This page is the résumé itself. You can also download it as a PDF.',
      descargar: 'Download PDF',
      perfil: 'Profile',
      experiencia: 'Experience',
      proyectos: 'Featured projects',
      stack: 'Tech stack',
      datos: 'Personal details',
      edad: 'Age',
      anios: 'years',
      nacionalidad: 'Nationality',
      situacion: 'Work status',
      idiomas: 'Languages',
      disponibilidad: 'Availability',
    },
    proyecto: {
      migas: 'Breadcrumb',
      inicio: 'Home',
      proyectos: 'Projects',
      problema: 'The problem',
      construido: 'What I built',
      resultado: 'The result',
      interesa: "Curious how it's solved under the hood? I'm happy to go into detail.",
      hablemos: "Let's talk",
      siguienteAria: 'Next project',
      siguiente: 'Next project',
      verlo: 'View it →',
    },
    e404: {
      metaTitulo: 'Page not found',
      metaDesc: "The page you're looking for doesn't exist.",
      error: 'Error 404',
      titulo: "This page doesn't exist",
      cuerpo:
        'The link is broken or the page moved. From the home page you can reach everything else.',
      inicio: 'Back to home',
      cv: 'View the résumé',
    },
  },
} as const;
