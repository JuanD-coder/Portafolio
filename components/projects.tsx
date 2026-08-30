"use client"

import type { CSSProperties } from "react"
import { Github, Eye, Smartphone, Monitor } from "lucide-react"
import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { isPlaceholder, projects, type Project } from "@/lib/content"

/** Marco del preview. Móvil o ventana según el tipo de proyecto — la forma
 *  del chrome ya dice dónde corre la cosa, sin necesidad de etiquetarlo. */
function Preview({ project }: { project: Project }) {
  const isMobile = project.kind === "mobile"

  const screen = project.image ? (
    <img
      src={project.image}
      alt={`Captura de ${project.title}`}
      loading="lazy"
      className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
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
      <div className="flex w-52 flex-col overflow-hidden border-2 border-line bg-void">
        <div className="flex h-5 shrink-0 items-center justify-center gap-1 border-b-2 border-line">
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="h-1 w-6 rounded-full bg-border" />
        </div>
        <div className="aspect-[9/16] w-full overflow-hidden">{screen}</div>
      </div>
    )
  }

  return (
    <figure className="window w-full max-w-sm">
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
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold uppercase tracking-[0.15em]">
                <span className="text-mag">{project.kind === "mobile" ? "Android" : "Web"}</span>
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
              <h3 className="mt-1 font-display text-3xl font-bold uppercase leading-none text-white transition-colors group-hover:text-cyan sm:text-4xl">
                {project.title}
              </h3>
            </div>
            <span className="shrink-0 bg-line px-2 py-1 text-xs font-bold text-black">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <p className="mt-5 border-l-4 border-cyan pl-4 text-lg font-medium leading-snug text-white">
            {project.summary}
          </p>
          <p className="mt-4 text-base leading-relaxed text-dim">{project.detail}</p>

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

export function Projects() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="projects"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        command="git log --oneline"
        title="Bitácora"
        note={`${projects.length} entradas`}
      />

      <div className="space-y-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
