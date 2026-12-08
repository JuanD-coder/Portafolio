"use client"

import { useState, type CSSProperties } from "react"
import { Eye, Github, Lightbulb, Monitor, Server, Smartphone, type LucideIcon } from "lucide-react"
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

/** Las categorías en el orden en que las lee un reclutador: primero los
 *  sistemas en producción, al final lo que sigue en diseño. */
const GROUPS: { kind: Project["kind"]; title: string; note: string }[] = [
  { kind: "web", title: "Web", note: "Plataformas, paneles y sitios" },
  { kind: "mobile", title: "Apps móviles", note: "Android nativo y multiplataforma" },
  { kind: "backend", title: "Backend e IA", note: "Agentes, APIs e integraciones" },
  { kind: "research", title: "Producto", note: "En diseño" },
]

/** Una sola grilla para todo: misma columna, mismo ancho, misma tarjeta. */
const GRID = "grid gap-6 md:grid-cols-2 lg:grid-cols-3"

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
 * Espacio de imagen, siempre del mismo tamaño (16:9) para que todas las
 * tarjetas midan igual. Sin captura queda un hueco con el ícono del tipo de
 * proyecto, listo para recibirla: basta con llenar `image` en content.ts.
 * Las capturas de móvil son verticales: se muestran enteras, no recortadas.
 */
function Media({ project }: { project: Project }) {
  const { Icon } = KIND[project.kind]

  return (
    <div className="aspect-video overflow-hidden border-b-2 border-line bg-void">
      {project.image ? (
        <img
          src={project.image}
          alt={`Captura de ${project.title}`}
          loading="lazy"
          className={`h-full w-full grayscale transition-all duration-500 group-hover:grayscale-0 ${
            project.kind === "mobile" ? "object-contain p-3" : "object-cover object-top"
          }`}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(45deg,var(--panel),var(--panel)_8px,var(--void)_8px,var(--void)_16px)]">
          <Icon className="h-8 w-8 text-border" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-dim">{project.slug}</span>
        </div>
      )}
    </div>
  )
}

/** Stack con logos, igual que en Skills: se reconoce de un vistazo y es
 *  donde el reclutador busca sus palabras clave. */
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
          className="btn-hard flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-white"
        >
          <Icon className="h-4 w-4" aria-hidden="true" /> {label}
        </a>
      ))}
    </div>
  )
}

/**
 * La tarjeta de proyecto. Una sola, para destacados y para el resto: mismo
 * tamaño, mismo orden de lectura. Cada bloque de texto reserva un número fijo
 * de líneas (`min-h-[Nlh]` + `line-clamp`), así un título corto o una
 * descripción breve no hacen una tarjeta más baja que su vecina. El detalle
 * largo se abre a pedido con "Leer más".
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const note = project.ai ? ["IA", project.ai] : project.impact ? ["Resultado", project.impact] : null

  return (
    <article
      className="panel group flex h-full flex-col"
      data-weight={project.featured ? "loud" : undefined}
      data-reveal
      // Cascada: cada columna entra un instante después de la anterior.
      style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties}
    >
      <Media project={project} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Meta project={project} />
        <h3 className="line-clamp-2 min-h-[2lh] font-display text-lg font-bold uppercase leading-tight text-white transition-colors group-hover:text-cyan">
          {project.title}
        </h3>
        <p className="line-clamp-2 min-h-[2lh] text-sm">
          <span className="font-bold text-cyan">{project.context}</span>
          <span aria-hidden="true" className="text-border">{" // "}</span>
          <span className="text-white">{project.roles.join(" · ")}</span>
        </p>
        <p className="line-clamp-3 min-h-[3lh] border-l-4 border-cyan pl-3 text-base font-medium leading-snug text-white">
          {project.summary}
        </p>

        <div>
          <p className={`text-sm leading-relaxed text-dim ${open ? "" : "line-clamp-3 min-h-[3lh]"}`}>
            {project.detail}
          </p>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-1 text-xs font-bold uppercase tracking-[0.15em] text-cyan hover:text-white"
          >
            {open ? "Leer menos" : "Leer más"}
          </button>
        </div>

        <p className="line-clamp-3 min-h-[3lh] text-sm leading-relaxed text-white">
          {note && (
            <>
              <b className="font-bold uppercase text-mag">{note[0]}: </b>
              {note[1]}
            </>
          )}
        </p>

        <div className="mt-auto flex flex-col gap-4 pt-2">
          <Stack items={project.stack} />
          <Links project={project} />
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const ref = useReveal<HTMLElement>()
  const featured = projects.filter((p) => p.featured)
  // Las categorías agrupan lo que no está destacado: arriba lo que hay que
  // ver sí o sí, abajo el resto del historial clasificado.
  const groups = GROUPS.map((g) => ({
    ...g,
    items: projects.filter((p) => p.kind === g.kind && !p.featured),
  })).filter((g) => g.items.length)
  const restCount = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <section
      id="projects"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader command="git log --oneline" title="Proyectos" note={`${projects.length} entradas`} />

      <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-dim">
        <span className="text-white">Destacados</span> <span className="text-border">{"//"}</span> si
        solo ves {featured.length}, que sean estos
      </p>
      <div className={GRID}>
        {featured.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      <div className="mt-16 mb-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-border pb-4">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-dim">
          <span className="text-white">Más trabajo</span> <span className="text-border">{"//"}</span>{" "}
          {restCount} entradas
        </p>
        {/* Índice: de un vistazo, qué tipo de trabajo hay y cuánto. */}
        <nav aria-label="Categorías de proyectos" className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.kind}
              href={`#projects-${g.kind}`}
              className="btn-hard flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-white"
            >
              {g.title} <span className="text-cyan">{g.items.length}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="space-y-12">
        {groups.map((g) => (
          <section
            key={g.kind}
            id={`projects-${g.kind}`}
            aria-labelledby={`projects-${g.kind}-title`}
            className="scroll-mt-24"
          >
            <h3 id={`projects-${g.kind}-title`} className="mb-5 flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-lg font-bold uppercase text-white">{g.title}</span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-dim">{g.note}</span>
            </h3>
            <div className={GRID}>
              {g.items.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
