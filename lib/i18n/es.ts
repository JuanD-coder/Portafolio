import type { ProjectStatus, ProjectText, SkillGroupId, Slug } from "@/lib/content"

/**
 * Copy en español: la lengua base de `/`. Es también la fuente del tipo
 * `Copy`: `en.ts` lo implementa, así que una clave que falte allí no compila.
 *
 * Lo que NO se traduce y por eso no está aquí: nombres de tecnologías, los
 * comandos de terminal de los encabezados (`git log --oneline`…), el arte
 * ASCII, slugs, URLs, correos e imágenes.
 */

const ACC = "Amazonian Coffee Co."

const projects: Record<Slug, ProjectText> = {
  "acc-terra": {
    title: "ACC Terra",
    summary: "Verifica con dron lo que una finca cafetera declara que tiene.",
    detail:
      "Antes de vender la historia de impacto de un lote hay que comprobarla. A partir de video 4K y telemetría de dron reconstruye el terreno y mide área real, pendiente, curvas de nivel, conteo de plantas y huecos contra la ficha declarada. Cada paso del pipeline es idempotente: si la entrada no cambió, no se recalcula.",
    context: ACC,
    roles: ["Arquitecto", "Backend", "Frontend", "DevOps", "Visión por computador"],
  },
  "crm-acc": {
    title: "CRM de prospección B2B",
    summary: "Encuentra, califica y contacta cafeterías y compradores de café.",
    detail:
      "Reemplaza la búsqueda manual de clientes: scraping de prospectos, clasificación con LLM, rondas de contacto por correo, Instagram, voz y WhatsApp, y un CRM con mapa y métricas. Las decisiones irreversibles (a quién se puede contactar) viven en funciones de la base de datos, no repetidas en tres lenguajes.",
    context: ACC,
    roles: ["Full-stack", "Integración de IA", "Automatización", "Despliegue"],
    ai: "El LLM clasifica prospectos; a quién se puede contactar lo deciden funciones de la base de datos, no el modelo.",
  },
  kapy: {
    title: "Kapy · agente de WhatsApp",
    summary: "Asistente de marca que atiende por WhatsApp y separa consumidor de cliente B2B.",
    detail:
      "Responde dudas sobre el café y la empresa y deriva cada conversación a la tienda o al formulario de mayoristas, sin inventar precios ni certificaciones. El 90 % de los cambios de negocio se hacen editando prompts, no código; firma HMAC, deduplicación y cola con reintentos para que un límite de la API nunca llegue al cliente.",
    context: ACC,
    roles: ["Ingeniería de prompts", "Backend", "Despliegue"],
    ai: "El modelo responde y deriva, pero no inventa precios ni certificaciones: el 90 % de los cambios de negocio se hacen en prompts, no en código.",
  },
  "encuesta-caficultores": {
    title: "Registro de caficultores",
    summary: "QR → bot de WhatsApp → encuesta de campo → código de rifa.",
    detail:
      "Recluta caficultores del Huila con identidad verificada y control de fraude: sin QR escaneado no hay encuesta, y un folio de 4 caracteres reemplaza al teléfono mal digitado. Máquina de estados construida alrededor de la ventana de 24 h de WhatsApp y un registro de encuestas para sumar nuevas sin tocar el núcleo.",
    context: ACC,
    roles: ["Full-stack", "Modelado de dominio", "Integración WhatsApp"],
  },
  reccon: {
    title: "Reccon",
    summary: "Contabilidad de la recolección de café que funciona sin señal.",
    detail:
      "En la finca se anotaba en cuaderno cuántos kilos trajo cada recolector y cuánto se le debe. Reccon registra kilos, jornales y pagos automáticos contra una base local, funciona sin internet y genera reportes en PDF y Excel. Proyecto en equipo, publicado en Play Store.",
    context: "Equipo de 2",
    roles: ["Desarrollador móvil principal", "Arquitectura Android"],
    impact: "Publicada en Play Store.",
  },
  otobit: {
    title: "Otobit",
    summary: "Reproductor de música para Android con letras japonesas sincronizadas.",
    detail:
      "Reproduce la biblioteca local y muestra la letra sincronizada en romaji, hiragana o katakana. La UI en Compose está separada del servicio de reproducción de Media3, así el audio sobrevive a los cambios de configuración y al ciclo de vida de la actividad.",
    context: "Proyecto propio",
    roles: ["Autor único", "Android"],
  },
  "cafe-verde": {
    title: "Landing café verde",
    summary: "Sitio B2B bilingüe para compradores de café verde.",
    detail:
      "Vende abastecimiento, no producto: catálogo, lotes y perfiles de productores en español e inglés. El tipado obliga a que ambos idiomas estén completos o el build falla; carga diferida de animaciones para cuidar el LCP.",
    context: ACC,
    roles: ["Full-stack", "Implementación de diseño", "SEO"],
  },
  "precio-cafe-verde": {
    title: "Referencia de precio de café verde",
    summary: "¿A cuánto se vende hoy un saco de café verde en Colombia, EE. UU. y Europa?",
    detail:
      "Recorre tiendas, extrae precio, tamaño y calidad con un LLM y lo muestra en un tablero. Cada unidad pagada se guarda al instante, así una búsqueda que se cae se retoma sin pagar dos veces.",
    context: ACC,
    roles: ["Pipeline de datos", "Extracción con IA", "Frontend", "Despliegue"],
    ai: "El LLM extrae precio, tamaño y calidad de cada tienda; cada unidad pagada se guarda al instante para no pagar dos veces.",
  },
  "reccon-web": {
    title: "Reccon · sitio web",
    summary: "Landing de la app Reccon: qué hace y cómo empezar.",
    detail: "Sitio de una página que presenta la app a caficultores: funciones, pasos y testimonios.",
    context: "Proyecto propio",
    roles: ["Frontend", "Diseño"],
  },
  "reccon-dashboard": {
    title: "Reccon · panel web",
    summary: "Panel para consultar en el navegador lo que registra la app.",
    detail: "Inicio de sesión, recolecciones, calendario e informes en PDF sobre los datos de la app en Firebase.",
    context: "Equipo de 2",
    roles: ["Frontend", "Reportes"],
  },
  xcampo: {
    title: "X+Campo",
    summary: "Mercado campesino móvil: del productor al comprador, sin intermediarios.",
    detail: "App móvil y API con chat en tiempo real, pensada para vendedores con poca familiaridad con apps.",
    context: "Equipo de 2",
    roles: ["Móvil", "Backend"],
  },
  sublime: {
    title: "Sublime Gestión",
    summary: "Inventario, facturación y caja para un negocio pequeño.",
    detail: "SPA con gráficos de ventas y exportación a PDF y Excel.",
    context: "Proyecto propio",
    roles: ["Autor único", "Frontend"],
  },
  cafola: {
    title: "Cafola",
    summary: "App gratuita y offline para caficultores del Huila: nómina, lotes, plata y reportes.",
    detail:
      "Investigación de mercado, matriz de competidores, modelo de datos y especificación v1. Pensada para gama baja (2 GB de RAM) y para usuarios con poca alfabetización digital; nada se borra, cada corrección guarda el antes y el después.",
    context: "Producto propio",
    roles: ["Investigación de producto", "Arquitectura", "UX"],
  },
  "motor-de-contenido": {
    title: "Motor de contenido",
    summary: "Método de copywriting convertido en 23 pasos ejecutables.",
    detail:
      "Sistema de documentos y scripts que lleva de la investigación del mercado a ángulos, titulares y piezas. Cada dato guarda su estado (verificado, supuesto o desconocido) y su evidencia, así las compuertas son consultas y no opiniones.",
    context: ACC,
    roles: ["Diseño del sistema", "Automatización"],
  },
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many)

export const es = {
  meta: {
    /* Esto es lo que se ve en Google y en la vista previa al pegar el enlace en
       LinkedIn: tiene que decir lo mismo que el hero, no el perfil de hace dos años. */
    title: "Juan David — Ingeniero de software / IA",
    description:
      "Sistemas web, apps Android y agentes con LLMs en producción. Next.js, Python, FastAPI, Kotlin y Supabase. Desde Colombia.",
    ogLocale: "es_CO",
    ogRole: "Ingeniero de software / IA",
    ogTagline: "Web · Android · Agentes con LLMs — Colombia",
  },
  skip: "Saltar al contenido",
  role: "Ingeniero de software / IA",
  /** Qué busca, dicho en una línea. Un "disponible" a secas obliga al
   *  reclutador a adivinar si es empleo, freelance o remoto.
   *  SUPUESTO: ajustar a lo que de verdad buscas. */
  availability: "Empleo o freelance · remoto",
  email: "Correo",
  nav: {
    label: "Navegación principal",
    open: "Abrir menú",
    close: "Cerrar menú",
    items: {
      projects: { label: "proyectos", desc: "Qué hice" },
      skills: { label: "skills", desc: "Con qué" },
      about: { label: "sobre mí", desc: "Quién" },
      contact: { label: "contacto", desc: "Dónde" },
    },
    switchTo: "Cambiar a inglés",
  },
  loader: {
    loading: "Cargando",
    projects: "proyectos",
    stack: "stack",
    about: "sobre mí",
    contact: "contacto",
  },
  hero: {
    pitchLead: "Diseño y entrego de punta a punta",
    pitchBold: ["sistemas web", "apps Android", "agentes con LLMs"],
    pitchAnd: "y",
    pitchTail: "que ya están en producción.",
    projects: "Ver proyectos",
    contact: "Contactar",
    resume: "Descargar CV",
    yearsLabel: "años programando",
    activeLabel: "proyectos activos",
    now: "Hoy",
    nowRole: "Ingeniero de software / IA en",
    mainStack: "Stack principal",
    base: "Base",
  },
  about: {
    title: "Sobre mí",
    note: "Quién escribe el código",
    portraitAlt: (name: string) => `Retrato de ${name}`,
    howIWork: "Cómo trabajo",
    bio: [
      "Construyo software que resuelve problemas reales del campo y del negocio del café.",
      "Empecé en Android nativo (Kotlin, Jetpack Compose) y hoy trabajo como ingeniero de software / IA en Amazonian Coffee Co.: diseño y entrego de punta a punta sistemas web, APIs, agentes con LLMs y pipelines de datos que ya están en producción.",
      "Trabajo desde Colombia, en Arch Linux, con preferencia por arquitecturas en capas, código tipado y las cosas hechas una sola vez y bien.",
    ],
    patterns: [
      "Del problema del negocio al sistema en producción, de punta a punta",
      "Arquitectura en capas: el dominio no conoce frameworks",
      "IA con límites: el LLM extrae y clasifica, las reglas viven en código y base de datos",
      "Offline-first para el campo: el teléfono es la fuente de verdad",
      "MVVM, Clean Architecture y SOLID en Android",
    ],
    stats: {
      keys: ["rol", "exp", "empresa", "base"] as [string, string, string, string],
      role: "Software / IA",
      years: (n: number) => `${n} años`,
    },
  },
  skills: {
    title: "Skills",
    note: "Con qué trabajo",
    bar: "core_stack · el número = proyectos, clic para verlos",
    chip: (item: string, n: number) => `${item}: ver ${n} ${plural(n, "proyecto", "proyectos")}`,
    mascot: "Mascota de Android en malla de alambre. Mantén pulsado para detenerla y arrastra para girarla.",
    mascotLoading: "cargando droide",
    groups: {
      languages: "Lenguajes",
      mobile: "Mobile",
      web: "Web",
      backend: "Backend e IA",
      tooling: "Tooling",
    } satisfies Record<SkillGroupId, string>,
  },
  projects: {
    title: "Proyectos",
    entries: (n: number) => `${n} entradas`,
    filter: "Filtrar proyectos",
    tabs: {
      featured: { label: "Destacados", note: "Si solo ves tres, que sean estos" },
      web: { label: "Web", note: "Plataformas, paneles y sitios" },
      mobile: { label: "Móvil", note: "Android nativo y multiplataforma" },
      backend: { label: "Backend e IA", note: "Agentes, APIs e integraciones" },
      research: { label: "Producto", note: "En diseño: investigación y especificación" },
      all: { label: "Todos", note: "El historial completo" },
    },
    kinds: { web: "Web", mobile: "Móvil", backend: "Backend", research: "Producto" },
    status: {
      active: "activo",
      delivered: "entregado",
      archived: "archivado",
      design: "en diseño",
    } satisfies Record<ProjectStatus, string>,
    withTech: "Con",
    count: (n: number) => `${n} ${plural(n, "proyecto", "proyectos")}`,
    clear: "Quitar filtro",
    code: "Código",
    demo: "Demo",
    noLinks: "Código privado · sin demo pública",
    stack: "Stack",
    mainStack: "Stack principal",
    details: "Ver detalles",
    close: "Cerrar detalle",
    open: "Abrir",
    privateScheme: "privado",
    for: "para: ",
    files: {
      solves: { file: "README.md", label: "Qué resuelve" },
      ai: { file: "ia.md", label: "Cómo uso la IA" },
      result: { file: "resultado.log", label: "Resultado" },
      team: { file: "equipo.yml", label: "Para quién y mi rol" },
      stack: { label: "Stack" },
      links: { file: "links.txt", label: "Enlaces" },
    },
    projectFiles: "Archivos del proyecto",
    openFiles: "Archivos abiertos",
    screenshotsOf: "Capturas de la app",
    screenshotAlt: (n: number, title: string) => `Captura ${n} de ${title}`,
    prevShot: "Captura anterior",
    nextShot: "Captura siguiente",
    viewShot: (n: number) => `Ver captura ${n}`,
    shotsSoon: "Capturas en camino",
    sheetLabel: "Ficha del proyecto",
    data: projects,
  },
  contact: {
    title: "Contacto",
    heading: "¿Empezamos algo?",
    body: "desarrollo web, Android y sistemas con IA. Escríbeme y te respondo con lo que necesito saber para darte una estimación.",
    cta: "Escribir un correo",
    cvValue: "Descargar PDF",
    pending: "Pendiente",
    signature: "firma.txt",
  },
  footer: {
    top: "Volver arriba",
  },
}

export type Copy = typeof es
