"use client"

import { useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react"
import { ArrowRight, Eye, Github, Lightbulb, Monitor, Server, Smartphone, X, type LucideIcon } from "lucide-react"
import { SectionHeader } from "./section-header"
import { TechIcon } from "./tech-icon"
import { useReveal } from "@/hooks/use-reveal"
import { isPlaceholder, projects, type Project } from "@/lib/content"

const KIND: Record<Project["kind"], { label: string; Icon: LucideIcon }> = {
  web: { label: "Web", Icon: Monitor },
  mobile: { label: "Móvil", Icon: Smartphone },
  backend: { label: "Backend", Icon: Server },
  research: { label: "Producto", Icon: Lightbulb },
}

/** Pestañas de filtro, en el orden en que las lee un reclutador: lo mejor
 *  primero, después por tipo, al final todo. Elegir una muestra solo esa;
 *  antes eran secciones apiladas con un título cada una y mucho aire entre
 *  medio. */
type Tab = "featured" | Project["kind"] | "all"
const TABS: { id: Tab; label: string; note: string }[] = [
  { id: "featured", label: "Destacados", note: "Si solo ves tres, que sean estos" },
  { id: "web", label: "Web", note: "Plataformas, paneles y sitios" },
  { id: "mobile", label: "Móvil", note: "Android nativo y multiplataforma" },
  { id: "backend", label: "Backend e IA", note: "Agentes, APIs e integraciones" },
  { id: "research", label: "Producto", note: "En diseño: investigación y especificación" },
  { id: "all", label: "Todos", note: "El historial completo" },
]

// Destacados primero también dentro de cada filtro.
const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
const byTab = (tab: Tab) =>
  tab === "featured" ? ordered.filter((p) => p.featured) : tab === "all" ? ordered : ordered.filter((p) => p.kind === tab)

/** Tipo · año · estado. */
function Meta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold uppercase tracking-[0.15em]">
      <span className="text-mag">{KIND[project.kind].label}</span>
      <span aria-hidden="true" className="text-border">·</span>
      <span className="text-dim">{project.year}</span>
      <span aria-hidden="true" className="text-border">·</span>
      <span className={project.status === "activo" ? "text-cyan" : "text-dim"}>
        {project.status === "activo" && (
          <span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 bg-cyan align-middle" />
        )}
        {project.status}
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
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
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
  const links = [
    { href: project.repo, label: "Código", Icon: Github },
    { href: project.demo, label: "Demo", Icon: Eye },
  ].filter((l) => !isPlaceholder(l.href))

  if (!links.length) {
    return <p className="text-xs font-bold uppercase tracking-[0.15em] text-dim">Código privado · sin demo pública</p>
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
  const extra = project.stack.length - CARD_STACK

  return (
    <article
      className="panel group flex h-full flex-col"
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

        <ul className="flex flex-wrap gap-1.5" aria-label="Stack principal">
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
          className="btn-hard [--btn-drop:3px] mt-auto flex w-fit items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white"
        >
          Ver detalles <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

/**
 * Detalle del proyecto en un <dialog> nativo: Esc, clic fuera o la X lo
 * cierran, y el foco vuelve solo al botón que lo abrió. El orden sigue lo
 * que recomiendan quienes revisan portafolios: qué resuelve, qué hice yo,
 * cómo, con qué resultado, y los enlaces para comprobarlo.
 */
function ProjectDetail({
  project,
  dialogRef,
  onClose,
}: {
  project: Project | null
  dialogRef: RefObject<HTMLDialogElement | null>
  onClose: () => void
}) {
  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // Un clic en el fondo llega al propio <dialog>: cierra.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-labelledby="project-detail-title"
      className="m-auto max-h-[92vh] w-[min(68rem,94vw)] overflow-y-auto border-4 border-line bg-panel p-0 text-white backdrop:bg-black/85"
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-line bg-line px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black">
            <span>{project.slug}.md</span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar detalle"
              className="grid h-9 w-9 place-items-center hover:bg-black hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid lg:grid-cols-[1fr_20rem]">
            <div className="flex flex-col gap-7 p-6 sm:p-8">
              <header className="flex flex-col gap-3">
                <Meta project={project} />
                <h2 id="project-detail-title" className="font-display text-xl font-bold uppercase leading-tight">
                  {project.title}
                </h2>
                <p className="border-l-4 border-cyan pl-4 text-md leading-snug">{project.summary}</p>
              </header>

              {/* Web: la captura horizontal va a lo ancho. Móvil: el teléfono
                  vertical va al costado del texto; arriba empujaba todo lo
                  demás fuera de la pantalla. */}
              {project.image && project.kind !== "mobile" && (
                <img src={project.image} alt={`Captura de ${project.title}`} className="w-full border-2 border-line" />
              )}

              <div className="flex flex-col gap-7 sm:flex-row sm:items-start">
                <div className="flex flex-1 flex-col gap-7">
                  <section>
                    <Label>Qué resuelve</Label>
                    <p className="max-w-[65ch] text-base leading-relaxed">{project.detail}</p>
                  </section>
                  {project.ai && (
                    <section>
                      <Label>Cómo uso la IA</Label>
                      <p className="max-w-[65ch] text-base leading-relaxed">{project.ai}</p>
                    </section>
                  )}
                  {project.impact && (
                    <section>
                      <Label>Resultado</Label>
                      <p className="max-w-[65ch] text-base leading-relaxed">{project.impact}</p>
                    </section>
                  )}
                </div>
                {project.image && project.kind === "mobile" && (
                  <img
                    src={project.image}
                    alt={`Captura de ${project.title}`}
                    className="mx-auto w-56 shrink-0 border-2 border-line shadow-[6px_6px_0_var(--cyan)]"
                  />
                )}
              </div>
            </div>

            <aside className="flex flex-col gap-7 border-t-2 border-line bg-void p-6 sm:p-8 lg:border-t-0 lg:border-l-2">
              <section>
                <Label>Para</Label>
                <p className="text-base font-bold text-cyan">{project.context}</p>
              </section>
              <section>
                <Label>Mi rol</Label>
                <ul className="flex flex-col gap-1.5 text-base">
                  {project.roles.map((role) => (
                    <li key={role} className="flex items-baseline gap-2">
                      <span aria-hidden="true" className="text-mag">▸</span>
                      {role}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <Label>Stack</Label>
                <Stack items={project.stack} />
              </section>
              <section>
                <Label>Enlaces</Label>
                <Links project={project} />
              </section>
            </aside>
          </div>
        </>
      )}
    </dialog>
  )
}

export function Projects() {
  const ref = useReveal<HTMLElement>()
  const [tab, setTab] = useState<Tab>("featured")
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const items = byTab(tab)
  const current = TABS.find((t) => t.id === tab)!

  const open = (project: Project) => {
    setSelected(project)
    dialog.current?.showModal()
  }

  // Flechas para recorrer las pestañas, con vuelta al principio.
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (index + delta + TABS.length) % TABS.length
    setTab(TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader command="git log --oneline" title="Proyectos" note={`${projects.length} entradas`} />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div role="tablist" aria-label="Filtrar proyectos" className="flex flex-wrap gap-2">
          {TABS.map((t, i) => {
            const isSelected = t.id === tab
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                role="tab"
                id={`tab-projects-${t.id}`}
                aria-selected={isSelected}
                aria-controls="projects-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="btn-hard [--btn-drop:3px] flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white"
              >
                {t.label}
                <span className={isSelected ? "text-mag" : "text-cyan"}>{byTab(t.id).length}</span>
              </button>
            )
          })}
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-dim">{current.note}</p>
      </div>

      <div
        role="tabpanel"
        id="projects-panel"
        aria-labelledby={`tab-projects-${tab}`}
        // key: remonta la grilla al cambiar de filtro para que la cascada se repita.
        key={tab}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} onOpen={() => open(project)} />
        ))}
      </div>

      <ProjectDetail project={selected} dialogRef={dialog} onClose={() => setSelected(null)} />
    </section>
  )
}
