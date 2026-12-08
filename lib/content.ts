/**
 * Contenido del portafolio.
 *
 * Todo el texto y los datos viven aquí para que editarlos no obligue a tocar
 * el markup de las secciones. Los campos marcados con TODO son marcadores
 * heredados: un reclutador que ve "tu@email.com" lee "esto no está terminado",
 * así que son lo primero que conviene reemplazar.
 */

export const profile = {
  handle: "JuanD-coder",
  name: "Juan David",
  /** El handle en katakana. kimu firma como キム junto a su nick latino; es
   *  su guiño más discreto y el que no cansa a la segunda visita. */
  kana: "フアン",
  role: "Ingeniero de software / IA",
  location: "Colombia",
  // TODO: año en que empezaste a programar. De aquí sale el "nivel" de la
  // ficha, que se calcula solo en vez de quedarse desactualizado.
  codingSince: 2021,
  email: "gutirrezvidalj@gmail.com",
  github: "https://github.com/JuanD-coder",
  linkedin: "https://www.linkedin.com/in/Juan-D-Vidal",
  // TODO: subir el CV a /public y apuntar aquí (p. ej. "/cv-juan-david.pdf").
  resume: "",
  /** Retrato de la ficha. Por ahora el avatar público de GitHub: un marco
   *  que dice "pendiente" se lee como sitio sin terminar. Cambiar por una
   *  foto en /public cuando exista. */
  portrait: "https://github.com/JuanD-coder.png?size=320",
  /** Qué busca, dicho en una línea. Un "disponible" a secas obliga al
   *  reclutador a adivinar si es empleo, freelance o remoto.
   *  SUPUESTO: ajustar a lo que de verdad buscas. */
  availability: "Empleo o freelance · remoto",
} as const

/** Años programando. Se calcula: un número escrito a mano envejece solo. */
export const yearsCoding = () => new Date().getFullYear() - profile.codingSince

/** ¿Hay algún marcador sin resolver? Las secciones lo usan para no presumir
 *  enlaces muertos como si funcionaran. */
export const isPlaceholder = (value: string) =>
  value === "" || value === "#" || value.includes("tu-perfil") || value.includes("tu@email")

export const bio = [
  "Construyo software que resuelve problemas reales del campo y del negocio del café.",
  "Empecé en Android nativo (Kotlin, Jetpack Compose) y hoy trabajo como ingeniero de software / IA en Amazonian Coffee Co.: diseño y entrego de punta a punta sistemas web, APIs, agentes con LLMs y pipelines de datos que ya están en producción.",
  "Trabajo desde Colombia, en Arch Linux, con preferencia por arquitecturas en capas, código tipado y las cosas hechas una sola vez y bien.",
] as const

/** Bloque de stats de la ficha. Vocabulario de rol, datos reales: el "nivel"
 *  son los años programando y se calcula, no se escribe a mano. */
export const stats = (): ReadonlyArray<[string, string]> => [
  ["nick", profile.kana],
  // "nivel 5" es un guiño; "5 años" es lo que busca un reclutador.
  ["exp", `${yearsCoding()} años`],
  ["clase", "Full-stack"],
  ["subclase", "Android · IA"],
  ["base", profile.location],
]

/** Texto de la cinta. Se repite dos veces en el DOM para que el bucle empalme. */
export const tickerItems = [
  "abierto a proyectos",
  "android nativo",
  "kotlin · jetpack compose",
  "agentes con llms",
  "python · fastapi",
  "next.js · supabase",
  "arch linux",
  profile.location,
] as const

/** Lectura tipo `neofetch`: el formato nativo de quien vive en una terminal.
 *  Alimenta la pestaña Setup del readme. */
export const fetchData: ReadonlyArray<[string, string]> = [
  ["os", "Arch Linux x86_64"],
  ["shell", "zsh"],
  ["editor", "Android Studio / IntelliJ"],
  ["lang", "Kotlin · Python · TypeScript"],
  ["runtime", "Android · Node · Python"],
  ["arch", "MVVM · Clean Architecture"],
  ["db", "PostgreSQL · Supabase · Room"],
  ["locale", "es_CO.UTF-8"],
]

export type SkillGroup = {
  label: string
  items: string[]
}

/** El stack como inventario: agrupado por para qué sirve cada cosa, no como
 *  una nube de logos. El orden y la categoría dicen algo; 17 badges de
 *  colores no decían nada. */
export const skillGroups: SkillGroup[] = [
  {
    label: "Lenguajes",
    items: ["Kotlin", "Python", "TypeScript", "Java", "SQL"],
  },
  {
    label: "Mobile",
    items: ["Jetpack Compose", "Room", "Hilt", "Media3", "Coroutines", "React Native"],
  },
  {
    label: "Web",
    items: ["Next.js", "React", "Tailwind CSS", "Vite"],
  },
  {
    label: "Backend e IA",
    items: ["FastAPI", "Spring Boot", "Supabase", "PostgreSQL", "SQLite", "REST", "LLMs (OpenRouter)"],
  },
  {
    label: "Tooling",
    items: ["Git", "Docker", "Vercel", "Railway", "Firebase", "Gradle"],
  },
]

export const patterns: string[] = [
  "Del problema del negocio al sistema en producción, de punta a punta",
  "Arquitectura en capas: el dominio no conoce frameworks",
  "IA con límites: el LLM extrae y clasifica, las reglas viven en código y base de datos",
  "Offline-first para el campo: el teléfono es la fuente de verdad",
  "MVVM, Clean Architecture y SOLID en Android",
]

export type Project = {
  slug: string
  title: string
  /** El pitch de una línea. Lo que hace, no cómo se hizo. */
  summary: string
  /** El detalle: el problema que resuelve y la decisión técnica que lo resolvió. */
  detail: string
  /** Para quién o con quién: empresa, equipo o proyecto propio. */
  context: string
  /** Los roles que cumplí, en orden de peso. */
  roles: string[]
  kind: "mobile" | "web" | "backend" | "research"
  year: string
  /** Estado real de la entrada, no decoración. */
  status: "activo" | "entregado" | "archivado" | "en diseño"
  stack: string[]
  /** Enlace público o "#". Repos privados de empresa quedan en "#". */
  repo: string
  demo: string
  /** Captura real en /public. Vacío = se dibuja un marcador honesto. */
  image: string
  /** Destacado = tarjeta grande arriba de todo. Pocos a propósito: un
   *  reclutador mira 2 o 3 proyectos, así que van los más fuertes y los que
   *  se pueden verificar. El resto va en la grilla compacta por categoría. */
  featured: boolean
  /** Cómo se usa y se acota la IA en el proyecto. Listar "LLMs" no prueba
   *  nada; decir qué hace el modelo y qué no se le deja decidir, sí. */
  ai?: string
  /** Resultado comprobable. Solo hechos: si no hay número, no se inventa.
   *  TODO: sumar métricas reales (usuarios, registros, horas ahorradas). */
  impact?: string
}

const ACC = "Amazonian Coffee Co."

export const projects: Project[] = [
  {
    slug: "acc-terra",
    title: "ACC Terra",
    summary: "Verifica con dron lo que una finca cafetera declara que tiene.",
    detail:
      "Antes de vender la historia de impacto de un lote hay que comprobarla. A partir de video 4K y telemetría de dron reconstruye el terreno y mide área real, pendiente, curvas de nivel, conteo de plantas y huecos contra la ficha declarada. Cada paso del pipeline es idempotente: si la entrada no cambió, no se recalcula.",
    context: ACC,
    roles: ["Arquitecto", "Backend", "Frontend", "DevOps", "Visión por computador"],
    kind: "web",
    year: "2026",
    status: "activo",
    stack: ["Python", "FastAPI", "OpenCV", "React", "three.js", "Docker"],
    repo: "#",
    demo: "#",
    image: "",
    featured: true,
  },
  {
    slug: "crm-acc",
    title: "CRM de prospección B2B",
    summary: "Encuentra, califica y contacta cafeterías y compradores de café.",
    detail:
      "Reemplaza la búsqueda manual de clientes: scraping de prospectos, clasificación con LLM, rondas de contacto por correo, Instagram, voz y WhatsApp, y un CRM con mapa y métricas. Las decisiones irreversibles (a quién se puede contactar) viven en funciones de la base de datos, no repetidas en tres lenguajes.",
    context: ACC,
    roles: ["Full-stack", "Integración de IA", "Automatización", "Despliegue"],
    kind: "web",
    year: "2026",
    status: "activo",
    stack: ["Next.js", "Supabase", "Python", "LLMs", "Apify", "Vercel"],
    repo: "#",
    demo: "#",
    image: "",
    ai: "El LLM clasifica prospectos; a quién se puede contactar lo deciden funciones de la base de datos, no el modelo.",
    featured: false,
  },
  {
    slug: "kapy",
    title: "Kapy · agente de WhatsApp",
    summary: "Asistente de marca que atiende por WhatsApp y separa consumidor de cliente B2B.",
    detail:
      "Responde dudas sobre el café y la empresa y deriva cada conversación a la tienda o al formulario de mayoristas, sin inventar precios ni certificaciones. El 90 % de los cambios de negocio se hacen editando prompts, no código; firma HMAC, deduplicación y cola con reintentos para que un límite de la API nunca llegue al cliente.",
    context: ACC,
    roles: ["Ingeniería de prompts", "Backend", "Despliegue"],
    kind: "backend",
    year: "2026",
    status: "activo",
    stack: ["Python", "FastAPI", "LLMs", "WhatsApp Cloud API", "Docker", "Railway"],
    repo: "#",
    demo: "#",
    image: "",
    ai: "El modelo responde y deriva, pero no inventa precios ni certificaciones: el 90 % de los cambios de negocio se hacen en prompts, no en código.",
    featured: true,
  },
  {
    slug: "encuesta-caficultores",
    title: "Registro de caficultores",
    summary: "QR → bot de WhatsApp → encuesta de campo → código de rifa.",
    detail:
      "Recluta caficultores del Huila con identidad verificada y control de fraude: sin QR escaneado no hay encuesta, y un folio de 4 caracteres reemplaza al teléfono mal digitado. Máquina de estados construida alrededor de la ventana de 24 h de WhatsApp y un registro de encuestas para sumar nuevas sin tocar el núcleo.",
    context: ACC,
    roles: ["Full-stack", "Modelado de dominio", "Integración WhatsApp"],
    kind: "web",
    year: "2026",
    status: "activo",
    stack: ["Next.js", "Supabase", "WhatsApp Cloud API", "Vitest"],
    repo: "#",
    demo: "https://encuesta-caficultores.vercel.app",
    image: "",
    featured: true,
  },
  {
    slug: "reccon",
    title: "Reccon",
    summary: "Contabilidad de la recolección de café que funciona sin señal.",
    detail:
      "En la finca se anotaba en cuaderno cuántos kilos trajo cada recolector y cuánto se le debe. Reccon registra kilos, jornales y pagos automáticos contra una base local, funciona sin internet y genera reportes en PDF y Excel. Proyecto en equipo, publicado en Play Store.",
    context: "Equipo de 2",
    roles: ["Desarrollador móvil principal", "Arquitectura Android"],
    kind: "mobile",
    year: "2023–2026",
    status: "activo",
    stack: ["Kotlin", "Room", "Hilt", "Firebase"],
    repo: "https://github.com/JuanD-coder/Reccon-Project",
    demo: "#",
    image: "/projects/reccon.webp",
    impact: "Publicada en Play Store.",
    featured: true,
  },
  {
    slug: "otobit",
    title: "Otobit",
    summary: "Reproductor de música para Android con letras japonesas sincronizadas.",
    detail:
      "Reproduce la biblioteca local y muestra la letra sincronizada en romaji, hiragana o katakana. La UI en Compose está separada del servicio de reproducción de Media3, así el audio sobrevive a los cambios de configuración y al ciclo de vida de la actividad.",
    context: "Proyecto propio",
    roles: ["Autor único", "Android"],
    kind: "mobile",
    year: "2025–2026",
    status: "activo",
    stack: ["Kotlin", "Jetpack Compose", "Media3", "Room", "Hilt"],
    repo: "https://github.com/JuanD-coder/Otobit",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "cafe-verde",
    title: "Landing café verde",
    summary: "Sitio B2B bilingüe para compradores de café verde.",
    detail:
      "Vende abastecimiento, no producto: catálogo, lotes y perfiles de productores en español e inglés. El tipado obliga a que ambos idiomas estén completos o el build falla; carga diferida de animaciones para cuidar el LCP.",
    context: ACC,
    roles: ["Full-stack", "Implementación de diseño", "SEO"],
    kind: "web",
    year: "2026",
    status: "activo",
    stack: ["Next.js", "GSAP", "Resend", "Vercel"],
    repo: "#",
    demo: "https://verde.amazoniancoffeeco.com",
    image: "/projects/cafe-verde.webp",
    featured: false,
  },
  {
    slug: "precio-cafe-verde",
    title: "Referencia de precio de café verde",
    summary: "¿A cuánto se vende hoy un saco de café verde en Colombia, EE. UU. y Europa?",
    detail:
      "Recorre tiendas, extrae precio, tamaño y calidad con un LLM y lo muestra en un tablero. Cada unidad pagada se guarda al instante, así una búsqueda que se cae se retoma sin pagar dos veces.",
    context: ACC,
    roles: ["Pipeline de datos", "Extracción con IA", "Frontend", "Despliegue"],
    kind: "web",
    year: "2026",
    status: "activo",
    stack: ["Python", "LLMs", "React", "Turso", "GitHub Actions"],
    repo: "#",
    demo: "#",
    image: "",
    ai: "El LLM extrae precio, tamaño y calidad de cada tienda; cada unidad pagada se guarda al instante para no pagar dos veces.",
    featured: false,
  },
  {
    slug: "reccon-web",
    title: "Reccon · sitio web",
    summary: "Landing de la app Reccon: qué hace y cómo empezar.",
    detail: "Sitio de una página que presenta la app a caficultores: funciones, pasos y testimonios.",
    context: "Proyecto propio",
    roles: ["Frontend", "Diseño"],
    kind: "web",
    year: "2026",
    status: "activo",
    stack: ["Next.js", "Tailwind CSS"],
    repo: "https://github.com/JuanD-coder/Reccon-Web",
    demo: "https://reccon-web.vercel.app",
    image: "/projects/reccon-web.webp",
    featured: false,
  },
  {
    slug: "reccon-dashboard",
    title: "Reccon · panel web",
    summary: "Panel para consultar en el navegador lo que registra la app.",
    detail: "Inicio de sesión, recolecciones, calendario e informes en PDF sobre los datos de la app en Firebase.",
    context: "Equipo de 2",
    roles: ["Frontend", "Reportes"],
    kind: "web",
    year: "2023–2026",
    status: "entregado",
    stack: ["JavaScript", "Firebase", "Tailwind CSS", "pdfmake"],
    repo: "https://github.com/JuanD-coder/Reccon-Web-Demo",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "xcampo",
    title: "X+Campo",
    summary: "Mercado campesino móvil: del productor al comprador, sin intermediarios.",
    detail: "App móvil y API con chat en tiempo real, pensada para vendedores con poca familiaridad con apps.",
    context: "Equipo de 2",
    roles: ["Móvil", "Backend"],
    kind: "mobile",
    year: "2024–2025",
    status: "entregado",
    stack: ["React Native", "Expo", "Spring Boot", "WebSocket"],
    repo: "https://github.com/JuanD-coder/XCampoApp",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "sublime",
    title: "Sublime Gestión",
    summary: "Inventario, facturación y caja para un negocio pequeño.",
    detail: "SPA con gráficos de ventas y exportación a PDF y Excel.",
    context: "Proyecto propio",
    roles: ["Autor único", "Frontend"],
    kind: "web",
    year: "2026",
    status: "entregado",
    stack: ["React", "Vite", "Chart.js", "jsPDF"],
    repo: "https://github.com/JuanD-coder/Sublime-Gestion-App",
    demo: "#",
    image: "/projects/sublime.webp",
    featured: false,
  },
  {
    slug: "cafola",
    title: "Cafola",
    summary: "App gratuita y offline para caficultores del Huila: nómina, lotes, plata y reportes.",
    detail:
      "Investigación de mercado, matriz de competidores, modelo de datos y especificación v1. Pensada para gama baja (2 GB de RAM) y para usuarios con poca alfabetización digital; nada se borra, cada corrección guarda el antes y el después.",
    context: "Producto propio",
    roles: ["Investigación de producto", "Arquitectura", "UX"],
    kind: "research",
    year: "2026",
    status: "en diseño",
    stack: ["Kotlin Multiplatform", "Compose Multiplatform", "Room", "Supabase"],
    repo: "#",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "motor-de-contenido",
    title: "Motor de contenido",
    summary: "Método de copywriting convertido en 23 pasos ejecutables.",
    detail:
      "Sistema de documentos y scripts que lleva de la investigación del mercado a ángulos, titulares y piezas. Cada dato guarda su estado (verificado, supuesto o desconocido) y su evidencia, así las compuertas son consultas y no opiniones.",
    context: ACC,
    roles: ["Diseño del sistema", "Automatización"],
    kind: "research",
    year: "2026",
    status: "en diseño",
    stack: ["Markdown", "YAML", "Python"],
    repo: "#",
    demo: "#",
    image: "",
    featured: false,
  },
]

/* El vocabulario de ficha de personaje es lo que se toma prestado de
   kimu-underground: no su paleta, sino que presenta a una persona como una
   partida guardada, mezclando los dos idiomas como se rotula un portafolio
   de desarrollador. */
export const navItems = [
  { id: "about", label: "readme", desc: "Quién" },
  { id: "skills", label: "skills", desc: "Con qué" },
  { id: "projects", label: "projects", desc: "Qué hice" },
  { id: "contact", label: "contacto", desc: "Dónde" },
] as const
