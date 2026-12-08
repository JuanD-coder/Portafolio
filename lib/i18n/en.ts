import type { ProjectText, Slug } from "@/lib/content"
import type { Copy } from "./es"

/** Copy en inglés: la lengua de `/en`. Mismos hechos que `es.ts`, sin
 *  afirmaciones nuevas. Tecnologías y comandos de terminal no se traducen. */

const ACC = "Amazonian Coffee Co."

const projects: Record<Slug, ProjectText> = {
  "acc-terra": {
    title: "ACC Terra",
    summary: "Uses drones to verify what a coffee farm says it has.",
    detail:
      "Before selling a lot's impact story, you have to prove it. From 4K video and drone telemetry it reconstructs the terrain and measures real area, slope, contour lines, plant count and gaps against the declared farm record. Every pipeline step is idempotent: if the input didn't change, nothing is recomputed.",
    context: ACC,
    roles: ["Architect", "Backend", "Frontend", "DevOps", "Computer vision"],
  },
  "crm-acc": {
    title: "B2B prospecting CRM",
    summary: "Finds, qualifies and contacts coffee shops and coffee buyers.",
    detail:
      "Replaces manual customer search: prospect scraping, LLM classification, outreach rounds by email, Instagram, voice and WhatsApp, and a CRM with a map and metrics. Irreversible decisions (who can be contacted) live in database functions, not repeated in three languages.",
    context: ACC,
    roles: ["Full-stack", "AI integration", "Automation", "Deployment"],
    ai: "The LLM classifies prospects; who can be contacted is decided by database functions, not by the model.",
  },
  kapy: {
    title: "Kapy · WhatsApp agent",
    summary: "Brand assistant that answers on WhatsApp and tells consumers apart from B2B customers.",
    detail:
      "Answers questions about the coffee and the company and routes each conversation to the store or to the wholesale form, without making up prices or certifications. 90% of business changes are made by editing prompts, not code; HMAC signing, deduplication and a retry queue keep an API limit from ever reaching the customer.",
    context: ACC,
    roles: ["Prompt engineering", "Backend", "Deployment"],
    ai: "The model answers and routes, but doesn't make up prices or certifications: 90% of business changes are made in prompts, not in code.",
  },
  "encuesta-caficultores": {
    title: "Coffee grower registry",
    summary: "QR → WhatsApp bot → field survey → raffle code.",
    detail:
      "Recruits coffee growers in Huila with verified identity and fraud control: no scanned QR, no survey, and a 4-character folio replaces a mistyped phone number. A state machine built around WhatsApp's 24-hour window and a survey registry, so new surveys can be added without touching the core.",
    context: ACC,
    roles: ["Full-stack", "Domain modeling", "WhatsApp integration"],
  },
  reccon: {
    title: "Reccon",
    summary: "Coffee-harvest bookkeeping that works without a signal.",
    detail:
      "On the farm, the kilos each picker brought in and what they are owed were written in a notebook. Reccon records kilos, day wages and automatic payments against a local database, works without internet and generates PDF and Excel reports. Team project, published on the Play Store.",
    context: "Team of 2",
    roles: ["Lead mobile developer", "Android architecture"],
    impact: "Published on the Play Store.",
  },
  otobit: {
    title: "Otobit",
    summary: "Android music player with synchronized Japanese lyrics.",
    detail:
      "Plays the local library and shows synchronized lyrics in romaji, hiragana or katakana. The Compose UI is separate from the Media3 playback service, so audio survives configuration changes and the activity lifecycle.",
    context: "Personal project",
    roles: ["Sole author", "Android"],
  },
  "cafe-verde": {
    title: "Green coffee landing",
    summary: "Bilingual B2B site for green coffee buyers.",
    detail:
      "Sells sourcing, not product: catalog, lots and producer profiles in Spanish and English. Typing forces both languages to be complete or the build fails; animations are lazy-loaded to protect LCP.",
    context: ACC,
    roles: ["Full-stack", "Design implementation", "SEO"],
  },
  "precio-cafe-verde": {
    title: "Green coffee price reference",
    summary: "How much does a sack of green coffee sell for today in Colombia, the US and Europe?",
    detail:
      "Crawls stores, extracts price, size and quality with an LLM and shows it on a dashboard. Every paid unit is saved instantly, so a search that crashes resumes without paying twice.",
    context: ACC,
    roles: ["Data pipeline", "AI extraction", "Frontend", "Deployment"],
    ai: "The LLM extracts price, size and quality from each store; every paid unit is saved instantly so it is never paid for twice.",
  },
  "reccon-web": {
    title: "Reccon · website",
    summary: "Landing page for the Reccon app: what it does and how to get started.",
    detail: "One-page site that presents the app to coffee growers: features, steps and testimonials.",
    context: "Personal project",
    roles: ["Frontend", "Design"],
  },
  "reccon-dashboard": {
    title: "Reccon · web dashboard",
    summary: "Dashboard to view in the browser what the app records.",
    detail: "Sign-in, harvests, calendar and PDF reports over the app's data in Firebase.",
    context: "Team of 2",
    roles: ["Frontend", "Reporting"],
  },
  xcampo: {
    title: "X+Campo",
    summary: "Mobile farmers' market: from producer to buyer, with no middlemen.",
    detail: "Mobile app and API with real-time chat, designed for sellers who are not very familiar with apps.",
    context: "Team of 2",
    roles: ["Mobile", "Backend"],
  },
  sublime: {
    title: "Sublime Gestión",
    summary: "Inventory, invoicing and cash register for a small business.",
    detail: "SPA with sales charts and PDF and Excel export.",
    context: "Personal project",
    roles: ["Sole author", "Frontend"],
  },
  cafola: {
    title: "Cafola",
    summary: "Free offline app for coffee growers in Huila: payroll, plots, money and reports.",
    detail:
      "Market research, competitor matrix, data model and v1 specification. Designed for low-end phones (2 GB of RAM) and for users with low digital literacy; nothing is deleted, every correction keeps the before and the after.",
    context: "Own product",
    roles: ["Product research", "Architecture", "UX"],
  },
  "motor-de-contenido": {
    title: "Content engine",
    summary: "A copywriting method turned into 23 executable steps.",
    detail:
      "System of documents and scripts that takes you from market research to angles, headlines and pieces. Every data point keeps its status (verified, assumed or unknown) and its evidence, so the gates are queries, not opinions.",
    context: ACC,
    roles: ["System design", "Automation"],
  },
}

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many)

export const en: Copy = {
  meta: {
    title: "Juan David — Software / AI Engineer",
    description:
      "Web systems, Android apps and LLM agents in production. Next.js, Python, FastAPI, Kotlin and Supabase. From Colombia.",
    ogLocale: "en_US",
    ogRole: "Software / AI Engineer",
    ogTagline: "Web · Android · LLM agents — Colombia",
  },
  skip: "Skip to content",
  role: "Software / AI Engineer",
  availability: "Employment or freelance · remote",
  email: "Email",
  nav: {
    label: "Main navigation",
    open: "Open menu",
    close: "Close menu",
    items: {
      projects: { label: "projects", desc: "What I did" },
      skills: { label: "skills", desc: "Built with" },
      about: { label: "about me", desc: "Who" },
      contact: { label: "contact", desc: "Where" },
    },
    switchTo: "Switch to Spanish",
  },
  loader: {
    loading: "Loading",
    projects: "projects",
    stack: "stack",
    about: "about me",
    contact: "contact",
  },
  hero: {
    pitchLead: "I design and deliver, end to end,",
    pitchBold: ["web systems", "Android apps", "LLM agents"],
    pitchAnd: "and",
    pitchTail: "that are already in production.",
    projects: "View projects",
    contact: "Get in touch",
    resume: "Download CV",
    yearsLabel: "years coding",
    activeLabel: "active projects",
    now: "Now",
    nowRole: "Software / AI engineer at",
    mainStack: "Main stack",
    base: "Based in",
  },
  about: {
    title: "About me",
    note: "Who writes the code",
    portraitAlt: (name: string) => `Portrait of ${name}`,
    howIWork: "How I work",
    bio: [
      "I build software that solves real problems in the field and in the coffee business.",
      "I started with native Android (Kotlin, Jetpack Compose) and today I work as a software / AI engineer at Amazonian Coffee Co.: I design and deliver, end to end, web systems, APIs, LLM agents and data pipelines that are already in production.",
      "I work from Colombia, on Arch Linux, favoring layered architectures, typed code and getting things done once and done right.",
    ],
    patterns: [
      "From the business problem to the production system, end to end",
      "Layered architecture: the domain knows nothing about frameworks",
      "AI with limits: the LLM extracts and classifies, the rules live in code and the database",
      "Offline-first for the field: the phone is the source of truth",
      "MVVM, Clean Architecture and SOLID on Android",
    ],
    stats: {
      keys: ["role", "exp", "company", "base"],
      role: "Software / AI",
      years: (n: number) => `${n} ${plural(n, "year", "years")}`,
    },
  },
  skills: {
    title: "Skills",
    note: "What I work with",
    bar: "core_stack · the number = projects, click to see them",
    chip: (item: string, n: number) => `${item}: view ${n} ${plural(n, "project", "projects")}`,
    mascot: "Android mascot in wireframe. Press and hold to stop it and drag to rotate it.",
    mascotLoading: "loading droid",
    groups: {
      languages: "Languages",
      mobile: "Mobile",
      web: "Web",
      backend: "Backend & AI",
      tooling: "Tooling",
    },
  },
  projects: {
    title: "Projects",
    entries: (n: number) => `${n} entries`,
    filter: "Filter projects",
    tabs: {
      featured: { label: "Featured", note: "If you only look at three, make it these" },
      web: { label: "Web", note: "Platforms, dashboards and sites" },
      mobile: { label: "Mobile", note: "Native Android and cross-platform" },
      backend: { label: "Backend & AI", note: "Agents, APIs and integrations" },
      research: { label: "Product", note: "In design: research and specification" },
      all: { label: "All", note: "The complete history" },
    },
    kinds: { web: "Web", mobile: "Mobile", backend: "Backend", research: "Product" },
    status: {
      active: "active",
      delivered: "delivered",
      archived: "archived",
      design: "in design",
    },
    withTech: "With",
    count: (n: number) => `${n} ${plural(n, "project", "projects")}`,
    clear: "Clear filter",
    code: "Code",
    demo: "Demo",
    noLinks: "Private code · no public demo",
    stack: "Stack",
    mainStack: "Main stack",
    details: "View details",
    close: "Close details",
    open: "Open",
    privateScheme: "private",
    for: "for: ",
    files: {
      solves: { file: "README.md", label: "What it solves" },
      ai: { file: "ai.md", label: "How I use AI" },
      result: { file: "result.log", label: "Result" },
      team: { file: "team.yml", label: "For whom and my role" },
      stack: { label: "Stack" },
      links: { file: "links.txt", label: "Links" },
    },
    projectFiles: "Project files",
    openFiles: "Open files",
    screenshotsOf: "App screenshots",
    screenshotAlt: (n: number, title: string) => `Screenshot ${n} of ${title}`,
    prevShot: "Previous screenshot",
    nextShot: "Next screenshot",
    viewShot: (n: number) => `View screenshot ${n}`,
    shotsSoon: "Screenshots coming soon",
    sheetLabel: "Project sheet",
    data: projects,
  },
  contact: {
    title: "Contact",
    heading: "Shall we start something?",
    body: "web development, Android and AI systems. Write to me and I'll reply with what I need to know to give you an estimate.",
    cta: "Send an email",
    cvValue: "Download PDF",
    pending: "Pending",
    signature: "signature.txt",
  },
  footer: {
    top: "Back to top",
  },
}
