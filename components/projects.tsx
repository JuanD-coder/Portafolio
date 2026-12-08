"use client"

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileCode,
  FileText,
  Folder,
  Github,
  Globe,
  Lightbulb,
  Lock,
  Monitor,
  Server,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react"
import { SectionHeader } from "./section-header"
import { TechIcon } from "./tech-icon"
import { useReveal } from "@/hooks/use-reveal"
import { isPlaceholder, usesTech, type Project } from "@/lib/content"
import { useLocale } from "@/lib/i18n"
import type { Copy } from "@/lib/i18n/es"

const KIND: Record<Project["kind"], { Icon: LucideIcon }> = {
  web: { Icon: Monitor },
  mobile: { Icon: Smartphone },
  backend: { Icon: Server },
  research: { Icon: Lightbulb },
}

/** Pestañas de filtro, en el orden en que las lee un reclutador: lo mejor
 *  primero, después por tipo, al final todo. Elegir una muestra solo esa;
 *  antes eran secciones apiladas con un título cada una y mucho aire entre
 *  medio. */
type Tab = "featured" | Project["kind"] | "all"
const TABS: Tab[] = ["featured", "web", "mobile", "backend", "research", "all"]

// Destacados primero también dentro de cada filtro.
const order = (projects: Project[]) => [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
const byTab = (ordered: Project[], tab: Tab) =>
  tab === "featured" ? ordered.filter((p) => p.featured) : tab === "all" ? ordered : ordered.filter((p) => p.kind === tab)

/** Evento con el que Skills pide ver los proyectos de una tecnología. */
const TECH_EVENT = "projects:tech"

/** Muestra Proyectos filtrado por `tech` y baja hasta ahí. */
export function showProjectsWith(tech: string) {
  window.dispatchEvent(new CustomEvent(TECH_EVENT, { detail: tech }))
  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
}

/** Tipo · año · estado. */
function Meta({ project }: { project: Project }) {
  const { t } = useLocale()
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold uppercase tracking-[0.15em]">
      <span className="text-mag">{t.projects.kinds[project.kind]}</span>
      <span aria-hidden="true" className="text-border">·</span>
      <span className="text-dim">{project.year}</span>
      <span aria-hidden="true" className="text-border">·</span>
      <span className={project.status === "active" ? "text-cyan" : "text-dim"}>
        {project.status === "active" && (
          <span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 bg-cyan align-middle" />
        )}
        {t.projects.status[project.status]}
      </span>
    </p>
  )
}

/**
 * Portada de la tarjeta, siempre 16:9 para que todas midan igual.
 * Las capturas de móvil son verticales (9:20): metidas enteras en el hueco
 * quedaban de 100 px de ancho e ilegibles. Aquí el teléfono se ve grande,
 * asomando desde arriba, y al pasar el mouse sube para enseñar más pantalla;
 * entera se ve en el detalle. Sin captura queda el hueco con el ícono del
 * tipo de proyecto, listo para recibirla: basta con llenar `image`.
 */
function Cover({ project }: { project: Project }) {
  const { Icon } = KIND[project.kind]

  if (!project.image) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(45deg,var(--panel),var(--panel)_8px,var(--void)_8px,var(--void)_16px)]">
        <Icon className="h-8 w-8 text-border" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-dim">{project.slug}</span>
      </div>
    )
  }

  if (project.kind === "mobile") {
    return (
      <div className="relative h-full bg-[radial-gradient(circle_at_50%_0%,var(--panel),var(--void)_70%)]">
        <div className="absolute top-5 left-1/2 w-[46%] -translate-x-1/2 border-2 border-line bg-void shadow-[6px_6px_0_var(--cyan)] transition-transform duration-700 ease-out group-hover:-translate-y-[35%]">
          <div className="flex h-4 items-center justify-center border-b-2 border-line">
            <span className="h-1 w-6 rounded-full bg-border" />
          </div>
          <img src={project.image} alt="" loading="lazy" className="block w-full" />
        </div>
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt=""
      loading="lazy"
      className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
    />
  )
}

/** Chips con logo: se reconocen de un vistazo y es donde el reclutador
 *  busca sus palabras clave. */
function Stack({ items }: { items: string[] }) {
  const { t } = useLocale()
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={t.projects.stack}>
      {items.map((tech) => (
        <li key={tech} className="flex items-center gap-1.5 border border-border bg-void px-2 py-0.5 text-xs text-white">
          <TechIcon name={tech} className="h-3 w-3" />
          {tech}
        </li>
      ))}
    </ul>
  )
}

/** Código y demo si existen; si no, una línea discreta. */
function Links({ project }: { project: Project }) {
  const { t } = useLocale()
  const links = [
    { href: project.repo, label: t.projects.code, Icon: Github },
    { href: project.demo, label: t.projects.demo, Icon: Eye },
  ].filter((l) => !isPlaceholder(l.href))

  if (!links.length) {
    return <p className="text-xs font-bold uppercase tracking-[0.15em] text-dim">{t.projects.noLinks}</p>
  }

  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ href, label, Icon }, i) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          {...(i === 0 ? {} : { "data-accent": "cyan" })}
          className="btn-hard flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white"
        >
          <Icon className="h-4 w-4" aria-hidden="true" /> {label}
        </a>
      ))}
    </div>
  )
}

/** Etiqueta de bloque dentro del detalle. */
function Label({ children }: { children: string }) {
  return <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-mag">{children}</h3>
}

/** Cuántos chips de stack caben en la tarjeta; el resto queda en el detalle. */
const CARD_STACK = 4

/**
 * La tarjeta: solo lo que un reclutador lee en cinco segundos. Qué es, qué
 * resuelve, para quién y con qué. Todo lo demás (el problema completo, el
 * rol, la IA, el resultado, la captura entera) vive en el detalle.
 * Cada bloque reserva un alto fijo (`min-h-[Nlh]` + `line-clamp`), así un
 * título corto no hace una tarjeta más baja que su vecina.
 */
function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { t } = useLocale()
  const extra = project.stack.length - CARD_STACK

  return (
    <article
      // `translate` y no `transform`: el reveal deja fijado transform.
      className="panel group flex h-full flex-col transition-[translate] duration-300 ease-out hover:-translate-y-1"
      data-weight={project.featured ? "loud" : undefined}
      // "in" desde el montaje: al cambiar de pestaña las tarjetas nuevas
      // entran en cascada; con [data-reveal] a secas quedaban invisibles,
      // porque el observer solo conoce las del primer render.
      data-reveal="in"
      // Cascada: cada columna entra un instante después de la anterior.
      style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties}
    >
      {/* Atajo con el mouse; con teclado se llega por "Ver detalles". */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onOpen}
        className="relative block aspect-video w-full cursor-pointer overflow-hidden border-b-2 border-line bg-void"
      >
        <Cover project={project} />
      </button>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Meta project={project} />
        <h3 className="line-clamp-2 min-h-[2lh] font-display text-lg font-bold uppercase leading-tight text-white transition-colors group-hover:text-cyan">
          {project.title}
        </h3>
        <p className="line-clamp-3 min-h-[3lh] text-md leading-snug text-white">{project.summary}</p>
        <p className="truncate text-sm text-dim">
          <span className="font-bold text-cyan">{project.context}</span> · {project.roles[0]}
        </p>

        <ul className="flex flex-wrap gap-1.5" aria-label={t.projects.mainStack}>
          {project.stack.slice(0, CARD_STACK).map((tech) => (
            <li key={tech} className="flex items-center gap-1.5 border border-border bg-void px-2 py-0.5 text-xs text-white">
              <TechIcon name={tech} className="h-3 w-3" />
              {tech}
            </li>
          ))}
          {extra > 0 && <li className="px-1 py-0.5 text-xs text-dim">+{extra}</li>}
        </ul>

        <button
          type="button"
          onClick={onOpen}
          className="btn-hard group/btn [--btn-drop:3px] mt-auto flex w-fit items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white"
        >
          {t.projects.details}
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

/** Todas las capturas del proyecto, en orden. */
const shotsOf = (p: Project) => [p.image, ...(p.gallery ?? [])].filter(Boolean)

/**
 * El contenido del detalle partido en "archivos". El IDE los lista en el
 * árbol y en las pestañas; el navegador los muestra como la página. Mismo
 * contenido, mismo orden: qué resuelve, IA, resultado, para quién y rol,
 * stack, enlaces. Es el orden que piden quienes revisan portafolios.
 */
function filesOf(p: Project, t: Copy) {
  const f = t.projects.files
  const text = (body: string) => <p className="max-w-[65ch] text-base leading-relaxed text-white">{body}</p>
  return [
    { id: "resuelve", file: f.solves.file, Icon: FileText, label: f.solves.label, body: text(p.detail) },
    ...(p.ai ? [{ id: "ia", file: f.ai.file, Icon: FileText, label: f.ai.label, body: text(p.ai) }] : []),
    ...(p.impact
      ? [{ id: "resultado", file: f.result.file, Icon: FileText, label: f.result.label, body: text(p.impact) }]
      : []),
    {
      id: "equipo",
      file: f.team.file,
      Icon: FileCode,
      label: f.team.label,
      body: (
        <div className="flex flex-col gap-2 text-base">
          <p>
            <span className="text-dim">{t.projects.for}</span>
            <span className="font-bold text-cyan">{p.context}</span>
          </p>
          <ul className="flex flex-col gap-1">
            {p.roles.map((role) => (
              <li key={role} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="text-mag">-</span>
                {role}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    { id: "stack", file: p.kind === "mobile" ? "build.gradle.kts" : "package.json", Icon: FileCode, label: f.stack.label, body: <Stack items={p.stack} /> },
    { id: "enlaces", file: f.links.file, Icon: FileText, label: f.links.label, body: <Links project={p} /> },
  ]
}

/** Botón de cerrar de las barras de título. */
function CloseButton({ onClose, dark }: { onClose: () => void; dark?: boolean }) {
  const { t } = useLocale()
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label={t.projects.close}
      className={`grid h-10 w-10 shrink-0 place-items-center transition-colors ${
        dark ? "hover:bg-mag hover:text-black" : "hover:bg-black hover:text-white"
      }`}
    >
      <X className="h-5 w-5" aria-hidden="true" />
    </button>
  )
}

/** Entrada en cascada del contenido: cada bloque llega 60 ms después. */
const boot = (i: number) =>
  ({ "data-reveal": "in", style: { "--reveal-delay": `${120 + i * 60}ms` } as CSSProperties }) as const

/**
 * Detalle de una app móvil, con la forma de un IDE de Android: a la
 * izquierda el árbol del proyecto y el editor con toda la información, a la
 * derecha el emulador con las capturas. El árbol y las pestañas no son
 * decorado: llevan a cada bloque del editor.
 */
function IdeDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useLocale()
  const files = filesOf(project, t)
  const shots = shotsOf(project)
  const [active, setActive] = useState(files[0].id)
  const [shot, setShot] = useState(0)

  const go = (id: string) => {
    setActive(id)
    document.getElementById(`detail-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      {/* Barra de título del IDE: nombre del proyecto y cerrar. */}
      <div className="flex shrink-0 items-center gap-4 border-b-2 border-line bg-panel px-3 py-1.5 text-xs">
        <span className="flex items-center gap-2 font-bold text-white">
          <span aria-hidden="true" className="grid h-5 w-5 place-items-center bg-droid text-[0.6rem] text-black">
            {project.title[0]}
          </span>
          {project.slug}
        </span>
        <span className="ml-auto">
          <CloseButton onClose={onClose} dark />
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[13rem_1fr_21rem] lg:overflow-hidden">
        {/* Árbol del proyecto */}
        <nav aria-label={t.projects.projectFiles} className="hidden border-r-2 border-border bg-void py-3 text-sm lg:block">
          <p className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.2em] text-dim">Project</p>
          <p className="flex items-center gap-2 px-3 py-1 text-white">
            <Folder className="h-4 w-4 text-cyan" aria-hidden="true" />
            {project.slug}
          </p>
          <ul>
            {files.map((f) => (
              <li key={f.id}>
                <button
                  type="button"
                  onClick={() => go(f.id)}
                  aria-current={active === f.id ? "true" : undefined}
                  className="flex w-full items-center gap-2 py-1 pr-3 pl-8 text-left text-dim transition-colors hover:bg-panel hover:text-white aria-[current=true]:bg-mag/15 aria-[current=true]:text-white"
                >
                  <f.Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{f.file}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Editor */}
        <div className="flex min-h-0 flex-col lg:overflow-hidden">
          <nav aria-label={t.projects.openFiles} className="flex shrink-0 overflow-x-auto border-b-2 border-border bg-void">
            {files.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-current={active === f.id ? "true" : undefined}
                onClick={() => go(f.id)}
                className="shrink-0 border-r border-border border-b-2 border-b-transparent px-3 py-1.5 text-xs text-dim transition-colors hover:text-white aria-[current=true]:border-b-mag aria-[current=true]:bg-panel aria-[current=true]:text-white"
              >
                {f.file}
              </button>
            ))}
          </nav>

          <div className="relative min-h-0 flex-1 lg:overflow-y-auto">
            {/* Medianil con números de línea: puro decorado, corre con el texto. */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 hidden w-10 overflow-hidden border-r border-border py-6 text-right text-xs leading-7 text-border select-none sm:block"
            >
              {Array.from({ length: 120 }, (_, i) => (
                <div key={i} className="pr-2">
                  {i + 1}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-8 p-6 sm:pl-16">
              <header className="flex flex-col gap-3" {...boot(0)}>
                <Meta project={project} />
                <h2 id="project-detail-title" className="font-display text-xl font-bold uppercase leading-tight">
                  {project.title}
                </h2>
                <p className="border-l-4 border-cyan pl-4 text-md leading-snug">{project.summary}</p>
              </header>
              {files.map((f, i) => (
                <section key={f.id} id={`detail-${f.id}`} className="scroll-mt-4" {...boot(i + 1)}>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-mag">
                    <span className="text-dim">{"// "}</span>
                    {f.label}
                  </h3>
                  {f.body}
                </section>
              ))}
            </div>
          </div>
        </div>

        {/* Emulador */}
        <aside
          aria-label={t.projects.screenshotsOf}
          className="order-first flex flex-col border-b-2 border-line bg-void lg:order-none lg:overflow-y-auto lg:border-b-0 lg:border-l-2"
        >
          <p className="flex items-center gap-2 border-b-2 border-border px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-dim">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            Running devices
            {shots.length > 0 && (
              <span className="ml-auto text-cyan">
                {shot + 1}/{shots.length}
              </span>
            )}
          </p>

          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
            {shots.length ? (
              <>
                <div
                  className="w-40 border-4 border-line bg-black shadow-[8px_8px_0_var(--cyan)] sm:w-48 lg:w-60"
                  {...boot(1)}
                >
                  <div className="flex h-5 items-center justify-center">
                    <span className="h-1.5 w-1.5 bg-border" />
                  </div>
                  <img
                    key={shots[shot]}
                    src={shots[shot]}
                    alt={t.projects.screenshotAlt(shot + 1, project.title)}
                    className="block w-full animate-in fade-in-0 slide-in-from-right-4 duration-300"
                  />
                  <div className="h-5" />
                </div>
                {shots.length > 1 && (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShot((shot - 1 + shots.length) % shots.length)}
                      aria-label={t.projects.prevShot}
                      className="btn-hard [--btn-drop:3px] grid h-10 w-10 place-items-center text-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    {shots.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setShot(i)}
                        aria-label={t.projects.viewShot(i + 1)}
                        aria-current={i === shot ? "true" : undefined}
                        className="h-2.5 w-2.5 border border-line transition-colors aria-[current=true]:bg-cyan"
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => setShot((shot + 1) % shots.length)}
                      aria-label={t.projects.nextShot}
                      className="btn-hard [--btn-drop:3px] grid h-10 w-10 place-items-center text-white"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex aspect-[9/16] w-40 flex-col items-center justify-center gap-3 border-4 border-dashed border-border text-center text-xs text-dim lg:w-52">
                <Smartphone className="h-8 w-8" aria-hidden="true" />
                {t.projects.shotsSoon}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Barra de estado */}
      {/* Barra de estado: estado real, años y lenguaje principal. */}
      <p className="flex shrink-0 items-center gap-4 border-t-2 border-line bg-panel px-3 py-1 text-xs text-dim">
        <span className={project.status === "active" ? "text-droid" : ""}>
          <span aria-hidden="true">● </span>
          {t.projects.status[project.status]}
        </span>
        <span>{project.year}</span>
        <span className="ml-auto">{project.stack[0]}</span>
      </p>
    </>
  )
}

/**
 * Detalle de una web (y de backend o producto): una ventana de navegador.
 * La captura es la página, la dirección es la demo real si existe, y al
 * costado un panel de inspector con quién, qué rol y con qué.
 */
function BrowserDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useLocale()
  const files = filesOf(project, t)
  const [story, facts] = [files.filter((f) => ["resuelve", "ia", "resultado"].includes(f.id)), files.slice(-3)]
  const shots = shotsOf(project)
  const [shot, setShot] = useState(0)
  const live = !isPlaceholder(project.demo)
  const url = live ? project.demo.replace(/^https?:\/\//, "") : `${t.projects.privateScheme}://${project.slug}`

  return (
    <>
      {/* Pestaña */}
      <div className="flex shrink-0 items-end gap-3 border-b-2 border-line bg-void px-3 pt-2">
        <span className="flex max-w-xs min-w-0 items-center gap-2 border-2 border-b-0 border-line bg-panel px-3 py-1.5 text-xs text-white">
          <Globe className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
          <span className="truncate">{project.title}</span>
        </span>
        <span className="ml-auto pb-1">
          <CloseButton onClose={onClose} dark />
        </span>
      </div>

      {/* Barra de dirección */}
      <div className="flex shrink-0 items-center gap-3 border-b-2 border-border bg-panel px-3 py-2 text-xs">
        <span className="flex min-w-0 flex-1 items-center gap-2 border border-border bg-void px-3 py-1.5">
          <Lock className={`h-3.5 w-3.5 shrink-0 ${live ? "text-cyan" : "text-dim"}`} aria-hidden="true" />
          <span className="truncate text-white">{url}</span>
        </span>
        {live && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hard [--btn-drop:3px] flex shrink-0 items-center gap-1.5 px-3 py-1.5 font-bold uppercase tracking-[0.15em] text-white"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" /> {t.projects.open}
          </a>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[1fr_21rem] lg:overflow-hidden">
        {/* La página */}
        <div className="lg:overflow-y-auto">
          {shots.length > 0 && (
            <div className="relative border-b-2 border-line bg-void">
              <img
                key={shots[shot]}
                src={shots[shot]}
                alt={t.projects.screenshotAlt(shot + 1, project.title)}
                className="block w-full animate-in fade-in-0 duration-500"
              />
              {shots.length > 1 && (
                <div className="absolute right-3 bottom-3 flex gap-2">
                  {shots.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setShot(i)}
                      aria-label={t.projects.viewShot(i + 1)}
                      aria-current={i === shot ? "true" : undefined}
                      className="btn-hard [--btn-drop:3px] grid h-10 w-10 place-items-center bg-void text-xs font-bold text-white"
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="flex flex-col gap-8 p-6 sm:p-8">
            <header className="flex flex-col gap-3" {...boot(0)}>
              <Meta project={project} />
              <h2 id="project-detail-title" className="font-display text-xl font-bold uppercase leading-tight">
                {project.title}
              </h2>
              <p className="border-l-4 border-cyan pl-4 text-md leading-snug">{project.summary}</p>
            </header>
            {story.map((f, i) => (
              <section key={f.id} {...boot(i + 1)}>
                <Label>{f.label}</Label>
                {f.body}
              </section>
            ))}
          </div>
        </div>

        {/* Inspector */}
        <aside aria-label={t.projects.sheetLabel} className="flex flex-col border-t-2 border-line bg-void lg:overflow-y-auto lg:border-t-0 lg:border-l-2">
          <p className="border-b-2 border-border px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-dim">
            {t.projects.sheetLabel}
          </p>
          <div className="flex flex-col gap-7 p-6">
            {facts.map((f, i) => (
              <section key={f.id} {...boot(i + 2)}>
                <Label>{f.label}</Label>
                {f.body}
              </section>
            ))}
          </div>
        </aside>
      </div>
    </>
  )
}

/**
 * El <dialog> nativo que aloja el detalle: Esc, clic fuera o la X lo
 * cierran y el foco vuelve solo al botón que lo abrió. Se enciende y se
 * apaga como un CRT (`.crt-dialog` en globals.css). El proyecto no se
 * borra al cerrar: así la animación de apagado no se queda sin contenido.
 */
function ProjectDetail({
  project,
  session,
  dialogRef,
}: {
  project: Project | null
  session: number
  dialogRef: RefObject<HTMLDialogElement | null>
}) {
  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      // Un clic en el fondo llega al propio <dialog>: cierra.
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="project-detail-title"
      className="crt-dialog m-auto h-[min(52rem,92vh)] w-[min(84rem,96vw)] flex-col overflow-hidden border-4 border-line bg-panel p-0 text-white shadow-[10px_10px_0_var(--mag)] open:flex"
    >
      {project &&
        (project.kind === "mobile" ? (
          <IdeDetail key={session} project={project} onClose={close} />
        ) : (
          <BrowserDetail key={session} project={project} onClose={close} />
        ))}
    </dialog>
  )
}

export function Projects() {
  const { t, projects } = useLocale()
  const ordered = order(projects)
  const ref = useReveal<HTMLElement>()
  const [tab, setTab] = useState<Tab>("featured")
  const [selected, setSelected] = useState<Project | null>(null)
  // Cuenta las aperturas: remonta el detalle para que su cascada se repita.
  const [session, setSession] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  // Filtro por tecnología, pedido desde Skills. Gana sobre la pestaña
  // hasta que se elige una pestaña o se quita.
  const [tech, setTech] = useState<string | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const items = tech ? ordered.filter((p) => usesTech(p, tech)) : byTab(ordered, tab)

  useEffect(() => {
    const onTech = (e: Event) => setTech((e as CustomEvent<string>).detail)
    window.addEventListener(TECH_EVENT, onTech)
    return () => window.removeEventListener(TECH_EVENT, onTech)
  }, [])

  const open = (project: Project) => {
    setSelected(project)
    setSession((n) => n + 1)
    dialog.current?.showModal()
  }

  // Flechas para recorrer las pestañas, con vuelta al principio.
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (index + delta + TABS.length) % TABS.length
    setTab(TABS[next])
    setTech(null)
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader command="git log --oneline" title={t.projects.title} note={t.projects.entries(projects.length)} />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div role="tablist" aria-label={t.projects.filter} className="flex flex-wrap gap-2">
          {TABS.map((id, i) => {
            const isSelected = id === tab
            return (
              <button
                key={id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                role="tab"
                id={`tab-projects-${id}`}
                aria-selected={isSelected && !tech}
                aria-controls="projects-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  setTab(id)
                  setTech(null)
                }}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="btn-hard [--btn-drop:3px] flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white"
              >
                {t.projects.tabs[id].label}
                <span className={isSelected ? "text-mag" : "text-cyan"}>{byTab(ordered, id).length}</span>
              </button>
            )
          })}
        </div>
        {tech ? (
          <p className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-dim" role="status">
            <span>
              {t.projects.withTech} <span className="text-cyan">{tech}</span> · {t.projects.count(items.length)}
            </span>
            <button
              type="button"
              onClick={() => setTech(null)}
              className="btn-hard [--btn-drop:3px] flex items-center gap-1.5 px-3 py-2 text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" /> {t.projects.clear}
            </button>
          </p>
        ) : (
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-dim">{t.projects.tabs[tab].note}</p>
        )}
      </div>

      <div
        role="tabpanel"
        id="projects-panel"
        aria-labelledby={`tab-projects-${tab}`}
        // key: remonta la grilla al cambiar de filtro para que la cascada se repita.
        key={`${tab}-${tech}`}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} onOpen={() => open(project)} />
        ))}
      </div>

      <ProjectDetail project={selected} session={session} dialogRef={dialog} />
    </section>
  )
}
