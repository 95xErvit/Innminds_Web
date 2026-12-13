// Contenido de las páginas de servicios.
// NOTA: textos, métricas y casos marcados como "ejemplo" son provisionales
// y deben reemplazarse por información real.

export type ServiceSlug = 'desarrollo-web' | 'diseno-ux-ui' | 'videojuegos' | 'realidades-mixtas';

export const SERVICE_LINKS: {
  slug: ServiceSlug;
  label: string;
  href: string;
  description: string;
  /** Nombre de la categoría en PlansData */
  planCategory: string;
}[] = [
  {
    slug: 'desarrollo-web',
    label: 'Desarrollo web',
    href: '/servicios/desarrollo-web',
    description: 'Sitios y plataformas rápidas, escalables y a la medida.',
    planCategory: 'Desarrollo Web',
  },
  {
    slug: 'diseno-ux-ui',
    label: 'Diseño UX/UI',
    href: '/servicios/diseno-ux-ui',
    description: 'Experiencias intuitivas que enamoran a tus usuarios.',
    planCategory: 'Diseño UX/UI',
  },
  {
    slug: 'videojuegos',
    label: 'Videojuegos',
    href: '/servicios/videojuegos',
    description: 'Juegos móviles desde la idea hasta las tiendas.',
    planCategory: 'Videojuegos',
  },
  {
    slug: 'realidades-mixtas',
    label: 'Realidades mixtas',
    href: '/servicios/realidades-mixtas',
    description: 'Experiencias inmersivas en AR, MR y VR.',
    planCategory: 'Realidades Mixtas',
  },
];

export const getServiceLink = (slug: ServiceSlug) => SERVICE_LINKS.find((s) => s.slug === slug)!;
export const getServiceByCategory = (category: string) =>
  SERVICE_LINKS.find((s) => s.planCategory === category);

/* ---------------------------------------------------------------- */
/* Desarrollo web                                                    */
/* ---------------------------------------------------------------- */
export const WebData = {
  stats: [
    { value: 40, suffix: '+', label: 'Proyectos web entregados' },
    { value: 100, suffix: '%', label: 'Diseños responsivos' },
    { value: 1.2, suffix: 's', label: 'Carga promedio (LCP)', decimals: 1 },
    { value: 98, suffix: '', label: 'Puntaje Lighthouse promedio' },
  ],
  process: [
    {
      title: 'Descubrimiento',
      description:
        'Entendemos tu negocio, tus usuarios y tus metas. Definimos alcance, contenidos y los indicadores con los que mediremos el éxito.',
      deliverables: ['Brief del proyecto', 'Mapa del sitio', 'Cronograma'],
    },
    {
      title: 'Arquitectura',
      description:
        'Elegimos la tecnología correcta (Next.js, WordPress, Shopify o a la medida) y diseñamos una base escalable, segura y fácil de mantener.',
      deliverables: ['Stack tecnológico', 'Modelo de datos', 'Wireframes'],
    },
    {
      title: 'Desarrollo',
      description:
        'Construimos en ciclos cortos con entregas visibles. Animaciones, integraciones y rendimiento se cuidan desde el primer commit.',
      deliverables: ['Ambiente de pruebas', 'Integraciones API', 'Panel administrable'],
    },
    {
      title: 'Lanzamiento',
      description:
        'Publicamos, medimos y optimizamos. Configuramos dominio, analítica y SEO, y te acompañamos con soporte después de salir al aire.',
      deliverables: ['Despliegue', 'Analítica y SEO', 'Soporte post-lanzamiento'],
    },
  ],
  trends: [
    { icon: 'next', title: 'Next.js y renderizado híbrido', description: 'Páginas que cargan al instante gracias a SSR, SSG y streaming.' },
    { icon: 'speed', title: 'Core Web Vitals', description: 'Optimizamos LCP, CLS e INP para que Google y tus usuarios lo noten.' },
    { icon: 'cms', title: 'CMS headless y WordPress', description: 'Administra tu contenido sin tocar una línea de código.' },
    { icon: 'motion', title: 'Animaciones y microinteracciones', description: 'Parallax, scroll fluido y detalles que hacen memorable tu marca.' },
    { icon: 'seo', title: 'SEO técnico', description: 'Metadatos, datos estructurados y sitemaps listos desde el día uno.' },
    { icon: 'api', title: 'Integraciones y pagos', description: 'Pasarelas de pago, CRMs, ERPs y APIs de terceros conectadas.' },
  ],
  cases: [
    {
      title: 'Vuelta al Mundo Tours',
      category: 'Ecommerce de viajes',
      description: 'Plataforma para promocionar paquetes y destinos, 100% responsiva y administrable.',
      image: '/imgs/VTM.png',
      href: 'https://www.vueltalmundotours.com.co/',
      metrics: ['+60% consultas', 'Catálogo autogestionable'],
    },
    {
      title: 'Canadog',
      category: 'Plataforma social',
      description: 'Web del hogar de paso Canadog con adopciones, tienda y panel de administración.',
      image: '/imgs/CanadogWeb.png',
      href: 'https://www.canadoglife.com/',
      metrics: ['Adopciones en línea', 'CMS propio'],
    },
    {
      title: 'Dashboard logístico (ejemplo)',
      category: 'Plataforma a la medida',
      description: 'Panel en tiempo real para seguimiento de envíos con mapas, alertas e integraciones API.',
      image: null,
      href: null,
      metrics: ['-35% tiempo operativo', 'Datos en tiempo real'],
    },
  ],
};

/* ---------------------------------------------------------------- */
/* Diseño UX/UI                                                      */
/* ---------------------------------------------------------------- */
export const UxData = {
  process: [
    { title: 'Investigar', description: 'Entrevistas, encuestas y análisis de la competencia para entender a tus usuarios.', color: '#FDB104' },
    { title: 'Definir', description: 'User personas, mapas de empatía y el problema que vamos a resolver.', color: '#F59BB0' },
    { title: 'Idear', description: 'Flujos de usuario, arquitectura de información y bocetos rápidos.', color: '#8FD3FE' },
    { title: 'Prototipar', description: 'Wireframes y prototipos interactivos de alta fidelidad en Figma.', color: '#A7E8A1' },
    { title: 'Testear', description: 'Pruebas de usabilidad con usuarios reales y mejoras continuas.', color: '#C9B6FF' },
  ],
  palette: [
    { name: 'Black IM', hex: '#222126' },
    { name: 'White IM', hex: '#F0EDE5' },
    { name: 'Blue IM', hex: '#2D64DA' },
    { name: 'Red IM', hex: '#E34A21' },
    { name: 'Orange IM', hex: '#FDB104' },
  ],
  cases: [
    {
      title: 'App de reservas (ejemplo)',
      category: 'App móvil',
      description: 'Rediseño del flujo de reserva: de 7 pasos a 3.',
      metric: '+42% conversión',
      comment: '¡El nuevo flujo es súper claro!',
      color: '#2D64DA',
    },
    {
      title: 'Canadog',
      category: 'Web',
      description: 'Interfaz cálida y amigable para adopciones y donaciones.',
      metric: '2× tiempo en sitio',
      comment: 'Las fichas de mascotas quedaron hermosas',
      color: '#E34A21',
    },
    {
      title: 'Banca digital (ejemplo)',
      category: 'Design system',
      description: 'Sistema de diseño con +120 componentes reutilizables.',
      metric: '-50% tiempo de diseño',
      comment: 'Ahora todo es consistente 🙌',
      color: '#FDB104',
    },
  ],
};

/* ---------------------------------------------------------------- */
/* Videojuegos                                                       */
/* ---------------------------------------------------------------- */
export const GameData = {
  levels: [
    {
      level: 1,
      title: 'La idea',
      description: 'Analizamos tu requerimiento: público objetivo, género, referentes y objetivos de negocio.',
      objectives: ['Definir el público', 'Analizar referentes', 'Validar la idea'],
      loot: 'Documento de concepto',
    },
    {
      level: 2,
      title: 'Diseño del juego',
      description: 'Creamos el GDD: mecánicas, progresión, economía, monetización y narrativa.',
      objectives: ['Mecánicas principales', 'Curva de dificultad', 'Modelo de monetización'],
      loot: 'Game Design Document',
    },
    {
      level: 3,
      title: 'Prototipo jugable',
      description: 'Construimos una versión jugable para probar la diversión antes de invertir en arte.',
      objectives: ['Core loop jugable', 'Pruebas internas', 'Ajustes de game feel'],
      loot: 'Prototipo (APK)',
    },
    {
      level: 4,
      title: 'Arte y sonido',
      description: 'Definimos el estilo visual, personajes, escenarios, interfaz, música y efectos.',
      objectives: ['Guía de arte', 'Assets 2D/3D', 'Música y SFX'],
      loot: 'Paquete de assets',
    },
    {
      level: 5,
      title: 'Desarrollo',
      description: 'Programamos niveles, sistemas y backend, optimizando para todo tipo de móviles.',
      objectives: ['Sistemas y niveles', 'Guardado y logros', 'Optimización móvil'],
      loot: 'Build beta',
    },
    {
      level: 6,
      title: 'QA y beta testers',
      description: 'Cazamos bugs, balanceamos la dificultad y escuchamos a jugadores reales.',
      objectives: ['Pruebas en dispositivos', 'Balance de dificultad', 'Feedback de jugadores'],
      loot: 'Release candidate',
    },
  ],
  boss: {
    title: 'Jefe final: la publicación',
    description: 'Preparamos fichas, capturas, trailers y cumplimos las políticas de Google Play y App Store para lanzar tu juego al mundo.',
    objectives: ['Ficha de tienda optimizada (ASO)', 'Revisión de políticas', 'Lanzamiento y analítica'],
  },
  inventory: [
    { name: 'Unity', description: 'Motor principal 2D/3D' },
    { name: 'C#', description: 'Lógica y sistemas del juego' },
    { name: 'Blender', description: 'Modelado y animación 3D' },
    { name: 'Firebase', description: 'Analítica, guardado y logros' },
    { name: 'Play Console', description: 'Publicación en Android' },
    { name: 'App Store', description: 'Publicación en iOS' },
  ],
  achievements: [
    {
      title: 'Space Dropit',
      description: 'Videojuego móvil publicado en Google Play.',
      stat: '10K+ descargas',
      image: '/imgs/SpaceDropit.jpg',
      href: 'https://play.google.com/store/apps/details?id=com.Woldev.SpaceDropIt&hl=es_419',
      rarity: 'Legendario',
    },
    {
      title: 'Juego educativo (ejemplo)',
      description: 'Juego para aprender matemáticas jugando, para colegios.',
      stat: '4.7★ en tiendas',
      image: null,
      href: null,
      rarity: 'Épico',
    },
    {
      title: 'Advergame (ejemplo)',
      description: 'Juego promocional para una campaña de marca.',
      stat: '25K partidas',
      image: null,
      href: null,
      rarity: 'Raro',
    },
  ],
};

/* ---------------------------------------------------------------- */
/* Realidades mixtas                                                 */
/* ---------------------------------------------------------------- */
export const XrData = {
  spectrum: [
    {
      key: 'real',
      title: 'Mundo real',
      description: 'El punto de partida: el espacio físico de tu cliente, sin capas digitales.',
    },
    {
      key: 'ar',
      title: 'Realidad aumentada (AR)',
      description: 'Superponemos información y objetos 3D sobre el mundo real desde el celular.',
    },
    {
      key: 'mr',
      title: 'Realidad mixta (MR)',
      description: 'Los objetos digitales conviven e interactúan con el entorno físico.',
    },
    {
      key: 'vr',
      title: 'Realidad virtual (VR)',
      description: 'Un mundo 100% digital e inmersivo, ideal para simulaciones y tours.',
    },
  ],
  useCases: [
    { title: 'Retail', description: 'Probadores virtuales y productos 3D en el espacio del cliente.', icon: 'retail' },
    { title: 'Inmobiliaria', description: 'Recorridos virtuales por proyectos que aún no existen.', icon: 'home' },
    { title: 'Educación', description: 'Clases inmersivas que convierten la teoría en experiencia.', icon: 'edu' },
    { title: 'Industria', description: 'Capacitación segura en simuladores de alto riesgo.', icon: 'industry' },
    { title: 'Marketing', description: 'Filtros y activaciones AR que viralizan tu marca.', icon: 'marketing' },
    { title: 'Turismo', description: 'Destinos y museos que cobran vida con capas digitales.', icon: 'travel' },
  ],
  process: [
    { title: 'Exploración', description: 'Definimos el objetivo y elegimos la tecnología: AR móvil, WebXR o visores.' },
    { title: 'Diseño 3D', description: 'Modelamos objetos y entornos optimizados para tiempo real.' },
    { title: 'Desarrollo', description: 'Programamos interacciones, físicas y conexión con tus sistemas.' },
    { title: 'Despliegue', description: 'Publicamos en tiendas, web o dispositivos y medimos el uso.' },
  ],
  cases: [
    { title: 'Tour inmobiliario VR (ejemplo)', description: 'Recorrido inmersivo por apartamentos sobre planos.', metric: '+30% ventas en preventa' },
    { title: 'Catálogo AR (ejemplo)', description: 'Muebles en 3D ubicados en la casa del cliente.', metric: '-25% devoluciones' },
    { title: 'Simulador industrial (ejemplo)', description: 'Capacitación de operarios sin riesgos reales.', metric: '-40% tiempo de entrenamiento' },
  ],
};
