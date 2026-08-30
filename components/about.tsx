"use client"

import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { bio, fetchData, patterns, profile } from "@/lib/content"

export function About() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader command="cat ficha.txt" title="Ficha" note="Quién escribe el código" />

      {/* Bento: los módulos tienen pesos distintos y los huecos del grid
          quedan a la vista como reglas. La bio ocupa el bloque grande; el
          resto son celdas de datos. */}
      <div className="bento" data-reveal>
        <div data-span="wide half tall">
          <h3 className="font-display text-xl font-bold uppercase text-mag">Resumen</h3>
          <p className="mt-4 font-display text-2xl leading-tight text-white sm:text-3xl">{bio[0]}</p>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-dim">
            {bio.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div data-span="half">
          <h3 className="font-display text-xl font-bold uppercase text-cyan">Clase</h3>
          <p className="mt-3 text-lg font-bold text-white">{profile.role}</p>
          <p className="mt-1 text-sm text-dim">Base: {profile.location}</p>
        </div>

        <div data-span="half">
          <h3 className="font-display text-xl font-bold uppercase text-cyan">Enfoque</h3>
          <ul className="mt-3 space-y-1.5 text-sm text-dim">
            {patterns.map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-mag" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* neofetch: el formato en el que un usuario de Arch se presenta. */}
        <div data-span="wide full">
          <h3 className="font-display text-xl font-bold uppercase text-cyan">Equipo</h3>
          <p className="mt-2 text-sm font-bold text-mag">
            {profile.handle.toLowerCase()}
            <span className="text-white">@</span>
            <span className="text-cyan">arch</span>
          </p>
          <dl className="mt-3 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {fetchData.map(([key, value]) => (
              <div key={key} className="flex gap-3">
                <dt className="w-16 shrink-0 font-bold text-cyan">{key}</dt>
                <dd className="min-w-0 text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <ul aria-hidden="true" className="mt-4 flex gap-1.5">
            {["#0b090f", "#ff4d4d", "#3ddc84", "#ffd23f", "#4285f4", "#f04fb4", "#4fe3e3", "#ede9f2"].map(
              (c) => (
                <li key={c} className="h-4 w-4 border border-border" style={{ background: c }} />
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
