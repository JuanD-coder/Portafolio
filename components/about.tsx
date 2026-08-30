"use client"

import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { bio, fetchData, patterns, profile, stats } from "@/lib/content"

export function About() {
  const ref = useReveal<HTMLElement>()
  const rows = stats()

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader command="cat ficha.txt" title="Ficha" note="Quién escribe el código" />

      {/* Bento: los módulos tienen pesos distintos y los huecos del grid
          quedan a la vista como reglas. */}
      <div className="bento" data-reveal>
        {/* Bloque de stats, calcado del CharacterStats de kimu: dos puntos
            centrados, valor a la derecha. */}
        <div data-span="half" className="flex flex-col">
          <span className="badge self-start">stats</span>
          <p className="mt-4 font-display text-3xl font-bold uppercase leading-none text-white">
            {profile.name}
          </p>
          <div className="stats mt-5 text-sm">
            {rows.map(([k, v]) => (
              <div key={k}>
                <b className="font-bold text-cyan">{k}</b>
                <span aria-hidden="true" className="text-dim">
                  :
                </span>
                <span className="text-white">{v}</span>
              </div>
            ))}
          </div>
          <p className="sep mt-auto pt-6 text-xs">
            <span aria-hidden="true" className="diamond" data-filled />
          </p>
        </div>

        <div data-span="wide half tall">
          <span className="badge self-start">resumen</span>
          <p className="mt-4 font-display text-2xl leading-tight text-white sm:text-3xl">{bio[0]}</p>
          <div className="reading mt-5 space-y-4 text-base text-dim">
            {bio.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div data-span="half">
          <span className="badge">enfoque</span>
          <ul className="mt-4 space-y-2 text-sm text-dim">
            {patterns.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="diamond mt-1 shrink-0 text-mag" data-filled />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* neofetch: el formato en el que un usuario de Arch se presenta. */}
        <div data-span="wide full">
          <span className="badge">equipo</span>
          <p className="mt-3 text-sm font-bold text-mag">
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
            {["#0b090f", "#ff4d4d", "#3ddc84", "#ffe500", "#4285f4", "#f04fb4", "#4fe3e3", "#ede9f2"].map(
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
