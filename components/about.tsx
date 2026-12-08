"use client"

import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { profile, stats } from "@/lib/content"
import { useLocale } from "@/lib/i18n"

/**
 * Ficha de personaje: retrato y datos a la izquierda, la historia a la
 * derecha. Todo a la vista: antes eran tres pestañas con solo íconos, y un
 * reclutador no hace clic en lo que no sabe qué es. La pestaña Setup (Arch,
 * zsh, editor) se fue: es identidad, no experiencia.
 */
export function About() {
  const { t } = useLocale()
  const { bio, patterns } = t.about
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader command="cat README.md" title={t.about.title} note={t.about.note} />

      <div className="flex flex-col border-2 border-line bg-panel lg:flex-row" data-reveal>
        {/* ---- Columna del personaje ---- */}
        <div className="flex shrink-0 flex-col gap-4 border-b-2 border-line p-5 sm:flex-row lg:w-72 lg:flex-col lg:border-b-0 lg:border-r-2">
          <div className="aspect-square w-full max-w-60 shrink-0 overflow-hidden border-2 border-border bg-void lg:max-w-none">
            {profile.portrait && (
              <img
                src={profile.portrait}
                alt={t.about.portraitAlt(profile.name)}
                className="h-full w-full object-cover [image-rendering:pixelated]"
              />
            )}
          </div>
          <dl className="w-full space-y-1 text-sm">
            {stats(t.about.stats).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="font-bold text-cyan">{k}</dt>
                <dd className="text-right text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---- La historia ---- */}
        <div className="grid min-w-0 flex-1 gap-8 p-6 sm:p-8 xl:grid-cols-[1fr_20rem]">
          <div className="space-y-4">
            <p className="max-w-[40ch] font-display text-lg leading-tight text-white sm:text-3xl">{bio[0]}</p>
            {bio.slice(1).map((paragraph) => (
              <p key={paragraph} className="max-w-[65ch] text-base leading-relaxed text-dim">
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h3 className="border-b-2 border-border pb-2 text-xs font-bold uppercase tracking-[0.2em] text-mag">
              {t.about.howIWork}
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white">
              {patterns.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span aria-hidden="true" className="diamond mt-1.5 shrink-0 text-mag" data-filled />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
