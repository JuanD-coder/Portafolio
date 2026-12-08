"use client"

import type { CSSProperties, ReactNode } from "react"
import { Github, Eye } from "lucide-react"
import { SectionHeader } from "./section-header"
import { TechIcon } from "./tech-icon"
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
  { kind: "web", title: "Web", note: "Plataformas, paneles y sitios" },
  { kind: "mobile", title: "Apps móviles", note: "Android nativo y multiplataforma" },
  { kind: "backend", title: "Backend e IA", note: "Agentes, APIs e integraciones" },
  { kind: "research", title: "Producto", note: "En diseño" },
]

/** Tipo · año · estado. */
function Meta({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold uppercase tracking-[0.15em]">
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

/** El stack con logos, igual que en Skills: se reconoce de un vistazo y es
 *  donde el reclutador busca sus palabras clave. */
function Stack({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
      {items.map((tech) => (
        <li
          key={tech}
          className={`flex items-center gap-1.5 border border-border bg-void text-white ${
            small ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm"
          }`}
        >
          <TechIcon name={tech} className={small ? "h-3 w-3" : "h-3.5 w-3.5"} />
          {tech}
        </li>
      ))}
    </ul>
  )
}

/** Código y demo si existen. Si no, una línea discreta: un hueco que dice
 *  "privado" no merece el mismo peso que un botón que lleva a algo. */
function Links({ project, small = false }: { project: Project; small?: boolean }) {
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
          className={`btn-hard flex items-center gap-2 font-bold uppercase tracking-[0.15em] text-white ${
            small ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" /> {label}
        </a>
      ))}
    </div>
  )
}

/** Captura real en su marco: móvil o ventana según dónde corre la cosa. Sin
 *  captura no se dibuja nada; un "captura pendiente" ocupaba media tarjeta. */
function Preview({ project }: { project: Project }) {
  const img = (
    <img
      src={project.image}
      alt={`Captura de ${project.title}`}
      loading="lazy"
      className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
    />
  )

  if (project.kind === "mobile") {
    return (
      <div className="mx-auto flex w-36 flex-col overflow-hidden border-2 border-line bg-void shadow-[6px_6px_0_var(--cyan)]">
        <div className="flex h-5 shrink-0 items-center justify-center gap-1 border-b-2 border-line">
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="h-1 w-6 rounded-full bg-border" />
        </div>
        <div className="aspect-[9/16] w-full overflow-hidden">{img}</div>
      </div>
    )
  }

  return (
    <figure className="window w-full" data-accent="cyan">
      <figcaption>
        <span>{project.slug}</span>
        <span aria-hidden="true" className="flex items-center gap-1.5 text-sm leading-none">
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </span>
      </figcaption>
      <div className="window-body aspect-[16/10] w-full bg-void">{img}</div>
    </figure>
  )
}

/** Fila de la ficha técnica: etiqueta fija a la izquierda, dato a la derecha. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
      <dt className="pt-0.5 text-xs font-bold uppercase tracking-[0.15em] text-mag">{label}</dt>
      <dd className="min-w-0 text-sm leading-relaxed text-white">{children}</dd>
    </div>
  )
}

/**
 * Proyecto destacado, en dos columnas con papeles distintos:
 * - izquierda, la historia: qué es y qué problema resuelve, para leer;
 * - derecha, la ficha técnica: rol, stack, IA y resultado, para escanear.
 * Un reclutador no técnico lee la izquierda; uno técnico salta a la derecha.
 */
function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="panel group grid grid-cols-1 lg:grid-cols-12" data-weight="loud" data-reveal>
      <div className="flex flex-col gap-5 p-6 sm:p-8 lg:col-span-7">
        <Meta project={project} />
        <h3 className="-mt-2 font-display text-3xl font-bold uppercase leading-none text-white transition-colors group-hover:text-cyan sm:text-4xl">
          {project.title}
        </h3>
        <p className="max-w-[60ch] border-l-4 border-cyan pl-4 text-md font-medium leading-snug text-white sm:text-lg">
          {project.summary}
        </p>
        <p className="max-w-[65ch] text-base leading-relaxed text-dim">{project.detail}</p>
        <div className="mt-auto pt-2">
          <Links project={project} />
        </div>
      </div>

      <div className="flex flex-col gap-6 border-t-2 border-line bg-void/60 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l-2">
        {project.image && <Preview project={project} />}
        <dl className="space-y-4">
          <Fact label="Para">{project.context}</Fact>
          <Fact label="Mi rol">{project.roles.join(" · ")}</Fact>
          <Fact label="Stack">
            <Stack items={project.stack} />
          </Fact>
          {project.ai && <Fact label="IA">{project.ai}</Fact>}
          {project.impact && <Fact label="Resultado">{project.impact}</Fact>}
        </dl>
      </div>
    </article>
  )
}

/** Entrada compacta del resto del historial: la misma información, en el
 *  orden en que se escanea y sin la historia larga. */
function CompactCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="panel group flex flex-col"
      data-reveal
      // Cascada: la segunda columna entra un instante después de la primera.
      style={{ "--reveal-delay": `${(index % 2) * 80}ms` } as CSSProperties}
    >
      {project.image && (
        <div className="aspect-[16/9] overflow-hidden border-b-2 border-line bg-void">
          <img
            src={project.image}
            alt={`Captura de ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <Meta project={project} />
        <h4 className="font-display text-lg font-bold uppercase leading-tight text-white">
          {project.title}
        </h4>
        <p className="text-sm">
          <span className="font-bold text-cyan">{project.context}</span>
          <span aria-hidden="true" className="text-border">{" // "}</span>
          <span className="text-white">{project.roles.join(" · ")}</span>
        </p>
        <p className="text-base font-medium leading-snug text-white">{project.summary}</p>
        <p className="text-sm leading-relaxed text-dim">{project.detail}</p>
        {(project.ai || project.impact) && (
          <dl className="space-y-1.5 text-sm">
            {project.ai && (
              <div className="flex gap-2">
                <dt className="shrink-0 font-bold uppercase text-mag">IA:</dt>
                <dd className="text-white">{project.ai}</dd>
              </div>
            )}
            {project.impact && (
              <div className="flex gap-2">
                <dt className="shrink-0 font-bold uppercase text-mag">Resultado:</dt>
                <dd className="text-white">{project.impact}</dd>
              </div>
            )}
          </dl>
        )}
        <Stack items={project.stack} small />
        <div className="mt-auto pt-3">
          <Links project={project} small />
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
      <div className="space-y-8">
        {featured.map((project) => (
          <FeaturedCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-20 mb-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-border pb-4">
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

      <div className="space-y-14">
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
            {/* items-start: una tarjeta sin captura no se estira hasta la
                altura de su vecina con captura; quedaba media tarjeta vacía. */}
            <div className="grid items-start gap-6 md:grid-cols-2">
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
