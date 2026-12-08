"use client"

import { ArrowDown, FileText, Github, Linkedin, Mail, Terminal } from "lucide-react"
import { TechIcon } from "./tech-icon"
import { profile, isPlaceholder, yearsCoding } from "@/lib/content"
import { useLocale } from "@/lib/i18n"

/** El stack principal, en el orden en que más se usa. */
const CORE = ["Kotlin", "Python", "TypeScript", "Next.js"]

/**
 * Lo que un reclutador tiene que llevarse en los primeros segundos, en este
 * orden: quién, qué hace, qué ofrece y cómo seguir. A la izquierda la
 * identidad y las acciones; a la derecha las pruebas (años, proyectos activos,
 * dónde trabaja hoy y con qué). Antes ese lugar lo ocupaba un arte ASCII que
 * no decía nada sobre el trabajo.
 */
export function Hero() {
  const { t, projects } = useLocale()
  const active = projects.filter((p) => p.status === "active").length
  const socials = [
    { href: profile.github, label: "GitHub", Icon: Github, hover: "hover:bg-cyan" },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin, hover: "hover:bg-mag" },
    { href: `mailto:${profile.email}`, label: t.email, Icon: Mail, hover: "hover:bg-line" },
  ]
  const proof: [string, string][] = [
    [`${yearsCoding()}`, t.hero.yearsLabel],
    [`${active}`, t.hero.activeLabel],
  ]

  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center justify-center px-4 pb-16 pt-24 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 border-4 border-line bg-void md:grid-cols-12">
          {/* Barra de estado del sistema */}
          <div className="col-span-full flex items-center justify-between gap-4 border-b-4 border-line px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white sm:text-sm">
              <Terminal className="h-4 w-4 text-mag" aria-hidden="true" />
              <span>boot: {profile.handle}</span>
            </div>
            <span className="hidden border-2 border-line bg-line px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-[3px_3px_0_var(--mag)] sm:inline-block">
              {t.availability}
            </span>
          </div>

          {/* Identidad, propuesta y acciones */}
          <div className="col-span-full flex flex-col justify-center gap-6 border-b-4 border-line p-6 sm:p-10 md:col-span-7 md:border-b-0 md:border-r-4">
            <div>
              <h1 className="title-hard font-display text-5xl font-bold uppercase leading-[0.85] text-white sm:text-7xl">
                Juan David
              </h1>
              <p className="mt-4 font-display text-lg font-bold uppercase text-cyan sm:text-3xl">
                {t.role}
              </p>
            </div>

            <p className="max-w-[52ch] text-md leading-relaxed text-white sm:text-lg">
              {t.hero.pitchLead} <b className="text-cyan">{t.hero.pitchBold[0]}</b>,{" "}
              <b className="text-cyan">{t.hero.pitchBold[1]}</b> {t.hero.pitchAnd}{" "}
              <b className="text-cyan">{t.hero.pitchBold[2]}</b> {t.hero.pitchTail}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                data-accent="cyan"
                className="btn-hard flex items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" /> {t.hero.projects}
              </a>
              <a
                href="#contact"
                className="btn-hard flex items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> {t.hero.contact}
              </a>
              {!isPlaceholder(profile.resume) && (
                <a
                  href={profile.resume}
                  download
                  className="btn-hard flex items-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" /> {t.hero.resume}
                </a>
              )}
            </div>
          </div>

          {/* Pruebas */}
          <div className="col-span-full flex flex-col md:col-span-5">
            <dl className="grid grid-cols-2 border-b-4 border-line">
              {proof.map(([value, label], i) => (
                // dt va primero en el DOM (lo pide <dl>); el número se pinta arriba.
                <div key={label} className={`flex flex-col-reverse p-6 ${i === 0 ? "border-r-4 border-line" : ""}`}>
                  <dt className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-dim">{label}</dt>
                  <dd className="text-5xl font-bold leading-none text-white">{value}</dd>
                </div>
              ))}
            </dl>

            <dl className="flex-1 space-y-5 border-b-4 border-line p-6">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-mag">{t.hero.now}</dt>
                <dd className="mt-1 text-base text-white">
                  {t.hero.nowRole} <b>{profile.company}</b>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-mag">{t.hero.mainStack}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {CORE.map((tech) => (
                    <span key={tech} className="flex items-center gap-1.5 border border-border px-2.5 py-1 text-sm text-white">
                      <TechIcon name={tech} className="h-3.5 w-3.5" />
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-mag">{t.hero.base}</dt>
                <dd className="mt-1 text-base text-white">{profile.location}</dd>
              </div>
            </dl>

            <ul className="grid grid-cols-3">
              {socials.map(({ href, label, Icon, hover }, i) => (
                <li key={label} className={i < 2 ? "border-r-4 border-line" : ""}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`flex h-16 items-center justify-center text-white transition-transform duration-75 active:translate-y-1 ${hover} hover:text-black`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
