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
  role: "Android & Spring Boot",
  location: "Colombia",
  // TODO: reemplazar por el correo real.
  email: "tu@email.com",
  github: "https://github.com/JuanD-coder",
  // TODO: reemplazar por la URL real de LinkedIn.
  linkedin: "https://linkedin.com/in/tu-perfil",
  // TODO: subir el CV a /public y apuntar aquí (p. ej. "/cv-juan-david.pdf").
  resume: "",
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
  items: string[]
}

/** Agrupado como un manifiesto de dependencias, no como una nube de logos:
 *  el orden y la categoría dicen algo, los 17 badges de colores no decían nada. */
export const skillGroups: SkillGroup[] = [
  {
    label: "languages",
    hint: "El día a día",
    items: ["Kotlin", "Java", "SQL", "TypeScript"],
  },
  {
    label: "android",
    hint: "Donde paso la mayor parte del tiempo",
    items: ["Jetpack Compose", "Material Design", "Room", "Coroutines", "Retrofit"],
  },
  {
    label: "backend",
    hint: "APIs y persistencia",
    items: ["Spring Boot", "Spring Security", "Hibernate", "REST", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "tooling",
    hint: "Entorno y entrega",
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
    stack: ["Kotlin", "Jetpack Compose", "Media3"],
    repo: "#",
    demo: "#",
    image: "",
  },
]

export const navItems = [
  { id: "about", label: "whoami", desc: "Sobre mí" },
  { id: "skills", label: "skills", desc: "Stack" },
  { id: "projects", label: "projects", desc: "Proyectos" },
  { id: "contact", label: "contact", desc: "Contacto" },
] as const
