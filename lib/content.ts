/**
 * Contenido del portafolio: solo los datos que no dependen del idioma (slug,
 * tipo, año, estado, stack, enlaces, imágenes). El texto que se traduce vive
 * en `lib/i18n/es.ts` y `lib/i18n/en.ts`, y se junta con estos datos en
 * `lib/i18n/index.tsx`. Así un proyecto se define una sola vez.
 *
 * Editar los datos no obliga a tocar el markup de las secciones. Los campos marcados con TODO son marcadores
 * heredados: un reclutador que ve "tu@email.com" lee "esto no está terminado",
 * así que son lo primero que conviene reemplazar.
 */

export const profile = {
  handle: "JuanD-coder",
  name: "Juan David",
  company: "Amazonian Coffee Co.",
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
} as const

/** Años programando. Se calcula: un número escrito a mano envejece solo. */
export const yearsCoding = () => new Date().getFullYear() - profile.codingSince

/** ¿Hay algún marcador sin resolver? Las secciones lo usan para no presumir
 *  enlaces muertos como si funcionaran. */
export const isPlaceholder = (value: string) =>
  value === "" || value === "#" || value.includes("tu-perfil") || value.includes("tu@email")

/** Datos de la ficha. Solo lo que un reclutador usa: rol, experiencia,
 *  dónde y para quién. El "nivel" se calcula, no se escribe a mano. */
export const stats = (t: {
  keys: [string, string, string, string]
  role: string
  years: (n: number) => string
}): ReadonlyArray<[string, string]> => [
  [t.keys[0], t.role],
  [t.keys[1], t.years(yearsCoding())],
  [t.keys[2], profile.company],
  [t.keys[3], profile.location],
]

export type SkillGroupId = "languages" | "mobile" | "web" | "backend" | "tooling"

/** El stack como inventario: agrupado por para qué sirve cada cosa, no como
 *  una nube de logos. El orden y la categoría dicen algo; 17 badges de
 *  colores no decían nada. Los nombres de tecnologías no se traducen. */
export const skillGroupData: { id: SkillGroupId; items: string[] }[] = [
  { id: "languages", items: ["Kotlin", "Python", "TypeScript", "Java", "SQL"] },
  { id: "mobile", items: ["Jetpack Compose", "Room", "Hilt", "Media3", "Coroutines", "React Native"] },
  { id: "web", items: ["Next.js", "React", "Tailwind CSS", "Vite"] },
  {
    id: "backend",
    items: ["FastAPI", "Spring Boot", "Supabase", "PostgreSQL", "SQLite", "REST", "LLMs (OpenRouter)"],
  },
  { id: "tooling", items: ["Git", "Docker", "Vercel", "Railway", "Firebase", "Gradle"] },
]

export type SkillGroup = { label: string; items: string[] }

export type Slug =
  | "acc-terra"
  | "crm-acc"
  | "kapy"
  | "encuesta-caficultores"
  | "reccon"
  | "otobit"
  | "cafe-verde"
  | "precio-cafe-verde"
  | "reccon-web"
  | "reccon-dashboard"
  | "xcampo"
  | "sublime"
  | "cafola"
  | "motor-de-contenido"

/** Texto traducible de un proyecto. */
export type ProjectText = {
  title: string
  /** El pitch de una línea. Lo que hace, no cómo se hizo. */
  summary: string
  /** El detalle: el problema que resuelve y la decisión técnica que lo resolvió. */
  detail: string
  /** Para quién o con quién: empresa, equipo o proyecto propio. */
  context: string
  /** Los roles que cumplí, en orden de peso. */
  roles: string[]
  /** Cómo se usa y se acota la IA en el proyecto. Listar "LLMs" no prueba
   *  nada; decir qué hace el modelo y qué no se le deja decidir, sí. */
  ai?: string
  /** Resultado comprobable. Solo hechos: si no hay número, no se inventa.
   *  TODO: sumar métricas reales (usuarios, registros, horas ahorradas). */
  impact?: string
}

export type ProjectStatus = "active" | "delivered" | "archived" | "design"

/** Datos de un proyecto que no cambian con el idioma. */
export type ProjectData = {
  slug: Slug
  kind: "mobile" | "web" | "backend" | "research"
  year: string
  /** Estado real de la entrada, no decoración. */
  status: ProjectStatus
  stack: string[]
  /** Enlace público o "#". Repos privados de empresa quedan en "#". */
  repo: string
  demo: string
  /** Captura en /public/projects (16:9; las de móvil pueden ser verticales).
   *  Vacío = la tarjeta reserva el hueco con el ícono del tipo de proyecto. */
  image: string
  /** Más capturas después de `image`, en el orden en que se recorren en el
   *  detalle (el emulador en móvil, el navegador en web). */
  gallery?: string[]
  /** Destacado = arriba de todo, en su propia fila. Tres a propósito: un
   *  reclutador mira 2 o 3 proyectos, y tres llenan la fila sin huecos. */
  featured: boolean
}

/** Un proyecto ya en un idioma: datos + texto. */
export type Project = ProjectData & ProjectText

export const projectData: ProjectData[] = [
  {
    slug: "acc-terra",
    kind: "web",
    year: "2026",
    status: "active",
    stack: ["Python", "FastAPI", "OpenCV", "React", "three.js", "Docker"],
    repo: "#",
    demo: "#",
    image: "/projects/acc-terra.webp",
    gallery: ["/projects/acc-terra-3d.webp", "/projects/acc-terra-fincas.webp"],
    featured: true,
  },
  {
    slug: "crm-acc",
    kind: "web",
    year: "2026",
    status: "active",
    stack: ["Next.js", "Supabase", "Python", "LLMs", "Apify", "Vercel"],
    repo: "#",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "kapy",
    kind: "backend",
    year: "2026",
    status: "active",
    stack: ["Python", "FastAPI", "LLMs", "WhatsApp Cloud API", "Docker", "Railway"],
    repo: "#",
    demo: "#",
    image: "",
    featured: true,
  },
  {
    slug: "encuesta-caficultores",
    kind: "web",
    year: "2026",
    status: "active",
    stack: ["Next.js", "Supabase", "WhatsApp Cloud API", "Vitest"],
    repo: "#",
    demo: "https://encuesta-caficultores.vercel.app",
    image: "",
    featured: false,
  },
  {
    slug: "reccon",
    kind: "mobile",
    year: "2023–2026",
    status: "active",
    stack: ["Kotlin", "Room", "Hilt", "Firebase"],
    repo: "https://github.com/JuanD-coder/Reccon-Project",
    demo: "#",
    image: "/projects/reccon.webp",
    featured: true,
  },
  {
    slug: "otobit",
    kind: "mobile",
    year: "2025–2026",
    status: "active",
    stack: ["Kotlin", "Jetpack Compose", "Media3", "Room", "Hilt"],
    repo: "https://github.com/JuanD-coder/Otobit",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "cafe-verde",
    kind: "web",
    year: "2026",
    status: "active",
    stack: ["Next.js", "GSAP", "Resend", "Vercel"],
    repo: "#",
    demo: "https://verde.amazoniancoffeeco.com",
    image: "/projects/cafe-verde.webp",
    featured: false,
  },
  {
    slug: "precio-cafe-verde",
    kind: "web",
    year: "2026",
    status: "active",
    stack: ["Python", "LLMs", "React", "Turso", "GitHub Actions"],
    repo: "#",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "reccon-web",
    kind: "web",
    year: "2026",
    status: "active",
    stack: ["Next.js", "Tailwind CSS"],
    repo: "https://github.com/JuanD-coder/Reccon-Web",
    demo: "https://reccon-web.vercel.app",
    image: "/projects/reccon-web.webp",
    featured: false,
  },
  {
    slug: "reccon-dashboard",
    kind: "web",
    year: "2023–2026",
    status: "delivered",
    stack: ["JavaScript", "Firebase", "Tailwind CSS", "pdfmake"],
    repo: "https://github.com/JuanD-coder/Reccon-Web-Demo",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "xcampo",
    kind: "mobile",
    year: "2024–2025",
    status: "delivered",
    stack: ["React Native", "Expo", "Spring Boot", "WebSocket"],
    repo: "https://github.com/JuanD-coder/XCampoApp",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "sublime",
    kind: "web",
    year: "2026",
    status: "delivered",
    stack: ["React", "Vite", "Chart.js", "jsPDF"],
    repo: "https://github.com/JuanD-coder/Sublime-Gestion-App",
    demo: "#",
    image: "/projects/sublime.webp",
    featured: false,
  },
  {
    slug: "cafola",
    kind: "research",
    year: "2026",
    status: "design",
    stack: ["Kotlin Multiplatform", "Compose Multiplatform", "Room", "Supabase"],
    repo: "#",
    demo: "#",
    image: "",
    featured: false,
  },
  {
    slug: "motor-de-contenido",
    kind: "research",
    year: "2026",
    status: "design",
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
export const navIds = ["projects", "skills", "about", "contact"] as const

/** ¿El proyecto usa esta tecnología? Lo entre paréntesis es aclaración:
 *  la skill "LLMs (OpenRouter)" cuenta los proyectos con "LLMs". */
export const usesTech = (project: Pick<ProjectData, "stack">, tech: string) =>
  project.stack.includes(tech.replace(/\s*\(.*\)$/, ""))
