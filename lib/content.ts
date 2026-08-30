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
  role: "Android & Spring Boot",
  location: "Colombia",
  // TODO: año en que empezaste a programar. De aquí sale el "nivel" de la
  // ficha, que se calcula solo en vez de quedarse desactualizado.
  codingSince: 2021,
  // TODO: reemplazar por el correo real.
  email: "tu@email.com",
  github: "https://github.com/JuanD-coder",
  // TODO: reemplazar por la URL real de LinkedIn.
  linkedin: "https://linkedin.com/in/tu-perfil",
  // TODO: subir el CV a /public y apuntar aquí (p. ej. "/cv-juan-david.pdf").
  resume: "",
  /** Retrato de la ficha: foto, avatar o chibi en /public.
   *  Vacío = se dibuja un marco vacío en su lugar, no una imagen prestada. */
  portrait: "",
} as const

/** ¿Hay algún marcador sin resolver? Las secciones lo usan para no presumir
 *  enlaces muertos como si funcionaran. */
export const isPlaceholder = (value: string) =>
  value === "" || value === "#" || value.includes("tu-perfil") || value.includes("tu@email")

export const bio = [
  "Construyo aplicaciones Android nativas y las APIs que las alimentan.",
  "Mi terreno es el ecosistema Android: Kotlin, Jetpack Compose y arquitecturas que sobreviven al crecimiento de la app. Del lado del servidor trabajo con Spring Boot y Java, porque una app móvil sólida rara vez termina en el dispositivo.",
  "Trabajo desde Colombia, en Arch Linux, con preferencia por MVVM, código tipado y las cosas hechas una sola vez y bien.",
] as const

/** Bloque de stats de la ficha. Vocabulario de rol, datos reales: el "nivel"
 *  son los años programando y se calcula, no se escribe a mano. */
export const stats = (): ReadonlyArray<[string, string]> => [
  ["nick", profile.kana],
  ["nivel", String(new Date().getFullYear() - profile.codingSince)],
  ["clase", "Android"],
  ["subclase", "Backend JVM"],
  ["base", profile.location],
]

/** Texto de la cinta. Se repite dos veces en el DOM para que el bucle empalme. */
export const tickerItems = [
  "abierto a proyectos",
  "android nativo",
  "kotlin · jetpack compose",
  "spring boot · java",
  "arch linux",
  profile.location,
] as const

/** Lectura tipo `neofetch`: el formato nativo de quien vive en una terminal. */
export const fetchData: ReadonlyArray<[string, string]> = [
  ["os", "Arch Linux x86_64"],
  ["shell", "zsh"],
  ["editor", "Android Studio / IntelliJ"],
  ["lang", "Kotlin · Java"],
  ["runtime", "Android · JVM"],
  ["arch", "MVVM · Clean Architecture"],
  ["db", "PostgreSQL · Room"],
  ["locale", "es_CO.UTF-8"],
]

export type SkillGroup = {
  label: string
  hint: string
  /** Peso del módulo en el bento: cuánto espacio pide en la rejilla. */
  span?: string
  items: string[]
}

/* El `span` es el peso del módulo en la rejilla, elegido por cuánto
   contenido lleva cada grupo: Android y Backend son los gordos y ocupan dos
   columnas; Lenguajes y Entorno, una. Antes todos pedían lo mismo, así que
   el bento salía como una tabla de 2x3 — que no es un bento. */
/** El stack como inventario: agrupado por para qué sirve cada cosa, no como
 *  una nube de logos. El orden y la categoría dicen algo; 17 badges de
 *  colores no decían nada. */
export const skillGroups: SkillGroup[] = [
  {
    label: "Lenguajes",
    hint: "El día a día",
    items: ["Kotlin", "Java", "SQL", "TypeScript"],
  },
  {
    label: "Android",
    hint: "Donde paso la mayor parte del tiempo",
    span: "half",
    items: ["Jetpack Compose", "Material Design", "Room", "Coroutines", "Retrofit"],
  },
  {
    label: "Backend",
    hint: "APIs y persistencia",
    span: "half",
    items: ["Spring Boot", "Spring Security", "Hibernate", "REST", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "Entorno",
    hint: "Herramientas y entrega",
    items: ["Git", "Docker", "Gradle", "Firebase", "Postman"],
  },
]

export const learning: string[] = ["Python", "React", "Next.js"]

export const patterns: string[] = [
  "Arquitectura MVVM",
  "Clean Architecture y SOLID",
  "Flujos reactivos y estado unidireccional",
  "Interfaces nativas optimizadas",
]

export type Project = {
  slug: string
  title: string
  /** El pitch de una línea. Lo que hace, no cómo se hizo. */
  summary: string
  /** El detalle: el problema y la decisión técnica que lo resolvió. */
  detail: string
  kind: "mobile" | "web"
  year: string
  /** Estado real de la entrada, no decoración. */
  status: "activo" | "entregado" | "archivado"
  stack: string[]
  repo: string
  demo: string
  /** Captura real en /public. Vacío = se dibuja un marcador honesto. */
  image: string
}

export const projects: Project[] = [
  {
    slug: "appreccon",
    title: "AppReccon",
    summary: "Contabilidad de recolección de café que funciona sin señal.",
    detail:
      "Las fincas cafeteras trabajan donde no hay cobertura. La app registra pesajes y jornales contra una base Room local y reconcilia por lotes cuando vuelve la conexión, sin perder registros ni duplicarlos.",
    kind: "mobile",
    year: "2025",
    status: "activo",
    stack: ["Kotlin", "Android", "Room", "Coroutines"],
    // TODO: apuntar al repositorio y a la demo reales.
    repo: "#",
    demo: "#",
    image: "",
  },
  {
    slug: "reccon-web",
    title: "Reccon Web",
    summary: "El panel administrativo sobre los datos que recoge AppReccon.",
    detail:
      "Consolida la producción de varias fincas en métricas de rendimiento por lote y recolector, y genera los reportes que antes se armaban a mano en hojas de cálculo.",
    kind: "web",
    year: "2025",
    status: "activo",
    stack: ["JavaScript", "React", "Tailwind"],
    repo: "#",
    demo: "#",
    image: "",
  },
  {
    slug: "xcampo",
    title: "XCampo",
    summary: "Marketplace que conecta al productor rural con el comprador final.",
    detail:
      "Elimina la cadena de intermediarios en la venta de producto agrícola. El reto de diseño fue una interfaz usable por vendedores con poca familiaridad con apps y en dispositivos de gama baja.",
    kind: "mobile",
    year: "2024",
    status: "entregado",
    stack: ["React Native", "Expo"],
    repo: "#",
    demo: "#",
    image: "",
  },
  {
    slug: "otobit",
    title: "Otobit",
    summary: "Reproductor multimedia local con foco en consumo de recursos.",
    detail:
      "Reproducción de biblioteca local sobre Media3, con la capa de UI en Compose separada del servicio de reproducción para que el audio sobreviva a los cambios de configuración y al ciclo de vida de la actividad.",
    kind: "mobile",
    year: "2024",
    status: "entregado",
    stack: ["Kotlin", "Jetpack Compose", "Media3"],
    repo: "#",
    demo: "#",
    image: "",
  },
]

/* El vocabulario de ficha de personaje es lo que se toma prestado de
   kimu-underground: no su paleta, sino que presenta a una persona como una
   partida guardada. Ficha / Inventario / Bitácora en lugar de
   Sobre mí / Habilidades / Proyectos. */
export const navItems = [
  { id: "about", label: "ficha", desc: "Quién" },
  { id: "skills", label: "inventario", desc: "Con qué" },
  { id: "projects", label: "bitácora", desc: "Qué hice" },
  { id: "contact", label: "contacto", desc: "Dónde" },
] as const
