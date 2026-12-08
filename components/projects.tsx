"use client"

import type { CSSProperties } from "react"
import { Github, Eye, Smartphone, Monitor } from "lucide-react"
import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { isPlaceholder, projects, type Project } from "@/lib/content"

const KIND_LABEL: Record<Project["kind"], string> = {
  mobile: "Móvil",
  web: "Web",
  backend: "Backend",
  research: "Producto",
}

/** Las categorías en el orden en que las lee un reclutador: primero los
 *  sistemas en producción, al final lo que sigue en diseño. */
const GROUPS: { kind: Project["kind"]; title: string; note: string }[] = [
  { kind: "web", title: "Web", note: "Plataformas, paneles y sitios en producción" },
  { kind: "mobile", title: "Apps móviles", note: "Android nativo y multiplataforma" },
  { kind: "backend", title: "Backend e IA", note: "Agentes, APIs e integraciones" },
  { kind: "research", title: "Producto", note: "En diseño: investigación y especificación" },
]

/** Tipo · año · estado. Compartido por las dos tarjetas. */
function Meta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold uppercase tracking-[0.15em]">
      <span className="text-mag">{KIND_LABEL[project.kind]}</span>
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

/** Para quién y qué hice. Es lo primero que busca un reclutador. */
function Roles({ project }: { project: Project }) {
  return (
    <p className="mt-4 text-sm">
      <span className="font-bold text-cyan">{project.context}</span>
      <span aria-hidden="true" className="text-border">{" // "}</span>
      <span className="text-white">{project.roles.join(" · ")}</span>
    </p>
  )
}

/** Lo que un reclutador no puede deducir del stack: qué se le deja hacer a
 *  la IA y qué resultado hay. Solo se pinta si el dato existe. */
function Evidence({ project, compact = false }: { project: Project; compact?: boolean }) {
  const rows = [
    ["IA", project.ai],
    ["Resultado", project.impact],
  ].filter((r): r is [string, string] => Boolean(r[1]))
  if (!rows.length) return null

  return (
    <dl className={`${compact ? "mt-3 text-sm" : "mt-4 text-base"} space-y-1.5`}>
      {rows.map(([k, v]) => (
        <div key={k} className="flex gap-2">
          <dt className="shrink-0 font-bold uppercase text-mag">{k}:</dt>
          <dd className="text-white">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Marco del preview. Móvil o ventana según el tipo de proyecto — la forma
 *  del chrome ya dice dónde corre la cosa, sin necesidad de etiquetarlo. */
function Preview({ project }: { project: Project }) {
  const isMobile = project.kind === "mobile"

  const screen = project.image ? (
    <img
      src={project.image}
      alt={`Captura de ${project.title}`}
      loading="lazy"
      className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
    />
  ) : (
    // Marcador honesto. Una foto de stock de Unsplash haciéndose pasar por
    // captura es peor que admitir que la captura falta.
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(45deg,var(--panel),var(--panel)_8px,var(--void)_8px,var(--void)_16px)] p-4 text-center">
      {isMobile ? (
        <Smartphone className="h-8 w-8 text-border" aria-hidden="true" />
      ) : (
        <Monitor className="h-8 w-8 text-border" aria-hidden="true" />
      )}
      <span className="text-xs font-bold uppercase tracking-[0.15em] text-dim">
        Captura pendiente
      </span>
    </div>
  )

  if (isMobile) {
    return (
      <div className="flex w-52 flex-col overflow-hidden border-2 border-line bg-void shadow-[6px_6px_0_var(--cyan)]">
        <div className="flex h-5 shrink-0 items-center justify-center gap-1 border-b-2 border-line">
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="h-1 w-6 rounded-full bg-border" />
        </div>
        <div className="aspect-[9/16] w-full overflow-hidden">{screen}</div>
      </div>
    )
  }

  return (
    <figure className="window w-full max-w-sm" data-accent="cyan">
      <figcaption>
        <span>{project.slug}</span>
        {/* Los tres controles de ventana, como en kimu-underground. */}
        <span aria-hidden="true" className="flex items-center gap-1.5 text-sm leading-none">
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </span>
      </figcaption>
      <div className="window-body aspect-[16/10] w-full bg-void">{screen}</div>
    </figure>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const repoLive = !isPlaceholder(project.repo)
  const demoLive = !isPlaceholder(project.demo)

  return (
    <article
      className="panel group grid grid-cols-1 lg:grid-cols-12"
      data-weight="loud"
      data-reveal
      style={{ "--reveal-delay": `${(index % 2) * 60}ms` } as CSSProperties}
    >
      <div className="hidden items-center justify-center border-r-2 border-line bg-void p-8 lg:col-span-5 lg:flex">
        <Preview project={project} />
      </div>

      <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <Meta project={project} />
              <h3 className="mt-1 font-display text-3xl font-bold uppercase leading-none text-white transition-colors group-hover:text-cyan sm:text-4xl">
                {project.title}
              </h3>
            </div>
            <span className="badge shrink-0">{String(index + 1).padStart(2, "0")}</span>
          </div>

          <Roles project={project} />

          <p className="mt-5 border-l-4 border-cyan pl-4 text-lg font-medium leading-snug text-white">
            {project.summary}
          </p>
          <p className="reading mt-4 text-base text-dim">{project.detail}</p>
          <Evidence project={project} />

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="border border-border px-2.5 py-1 text-sm text-dim">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {repoLive ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hard flex flex-1 items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> Ver código
            </a>
          ) : (
            <span className="flex flex-1 items-center justify-center gap-2 border-2 border-dashed border-border px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-dim">
              Código privado
            </span>
          )}

          {demoLive ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              data-accent="cyan"
              className="btn-hard flex flex-1 items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white"
            >
              <Eye className="h-4 w-4" aria-hidden="true" /> Ver demo
            </a>
          ) : (
            <span className="flex flex-1 items-center justify-center gap-2 border-2 border-dashed border-border px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-dim">
              Sin demo pública
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

/** Entrada compacta para el resto del historial: lo mismo, sin preview. */
function CompactCard({ project, index }: { project: Project; index: number }) {
  const links = [
    { href: project.repo, label: "Código", Icon: Github },
    { href: project.demo, label: "Demo", Icon: Eye },
  ].filter((l) => !isPlaceholder(l.href))

  return (
    <article
      className="panel group flex flex-col p-6"
      data-reveal
      // Cascada: la segunda columna entra un instante después de la primera.
      style={{ "--reveal-delay": `${(index % 2) * 80}ms` } as CSSProperties}
    >
      {project.image && (
        <div className="-mx-6 -mt-6 mb-5 aspect-[16/10] overflow-hidden border-b-2 border-line bg-void">
          <img
            src={project.image}
            alt={`Captura de ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
          />
        </div>
      )}
      <Meta project={project} />
      <h3 className="mt-1 font-display text-2xl font-bold uppercase leading-none text-white">
        {project.title}
      </h3>
      <Roles project={project} />
      <p className="mt-3 text-base font-medium leading-snug text-white">{project.summary}</p>
      <p className="reading mt-2 text-sm text-dim">{project.detail}</p>
      <Evidence project={project} compact />
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech} className="border border-border px-2 py-0.5 text-xs text-dim">
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex gap-3 pt-5">
        {links.length ? (
          links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hard flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white"
            >
              <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            </a>
          ))
        ) : (
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-dim">Código privado</span>
        )}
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
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        command="git log --oneline"
        title="Projects"
        note={`${projects.length} entradas`}
      />

      <h3 className="mb-8 flex flex-wrap items-baseline gap-x-3 border-b-2 border-border pb-3">
        <span className="font-display text-3xl font-bold uppercase text-white">Destacados</span>
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-dim">
          Si solo ves {featured.length}, que sean estos
        </span>
      </h3>
      <div className="space-y-12">
        {featured.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      <h3 className="mt-24 mb-6 text-sm font-bold uppercase tracking-[0.25em] text-dim">
        Más trabajo <span className="text-border">{"//"}</span> {restCount} entradas por categoría
      </h3>

      {/* Índice: de un vistazo, qué tipo de trabajo hay y cuánto. */}
      <nav aria-label="Categorías de proyectos" className="mb-12 flex flex-wrap gap-3">
        {groups.map((g) => (
          <a
            key={g.kind}
            href={`#projects-${g.kind}`}
            className="btn-hard flex items-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-[0.15em] text-white"
          >
            {g.title} <span className="text-cyan">{g.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="space-y-16">
        {groups.map((g) => (
          <section
            key={g.kind}
            id={`projects-${g.kind}`}
            aria-labelledby={`projects-${g.kind}-title`}
            className="scroll-mt-24"
          >
            <h4
              id={`projects-${g.kind}-title`}
              className="mb-6 flex flex-wrap items-baseline gap-x-3 border-b-2 border-border pb-3"
            >
              <span className="font-display text-2xl font-bold uppercase text-white">{g.title}</span>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-dim">{g.note}</span>
            </h4>
            <div className="grid gap-6 md:grid-cols-2">
              {g.items.map((project, i) => (
                <CompactCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
