"use client"

import type { CSSProperties } from "react"
import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { learning, patterns, skillGroups } from "@/lib/content"

export function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        command="cat stack.lock"
        title="Stack"
        note="Agrupado por para qué sirve"
        accent="cyan"
      />

      {/* Antes esto eran 17 imágenes de img.shields.io: 17 peticiones externas,
          17 colores de marca ajenos peleando con la paleta, y cero texto para
          quien no carga imágenes. Ahora es un manifiesto de dependencias. */}
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <section
            key={group.label}
            data-reveal
            style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
          >
            <h3 className="flex items-baseline gap-3 border-b border-border pb-2">
              <span className="font-display text-xl font-bold uppercase text-white">
                {group.label}
              </span>
              <span className="text-sm text-dim">{group.hint}</span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border-2 border-border px-3 py-1.5 text-sm font-medium text-white transition-colors hover:border-cyan hover:text-cyan"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div
          className="lg:col-span-7"
          data-reveal
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <h3 className="font-display text-xl font-bold uppercase text-white">Cómo trabajo</h3>
          <ul className="mt-4 space-y-2.5 text-base text-dim">
            {patterns.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-mag" />
                {p}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-xl font-bold uppercase text-white">
            Aprendiendo ahora
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {learning.map((item) => (
              <li
                key={item}
                className="border-2 border-dashed border-mag/50 px-3 py-1.5 text-sm font-medium text-mag"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="flex justify-center lg:col-span-5"
          data-reveal
          style={{ "--reveal-delay": "160ms" } as CSSProperties}
        >
          <AndroidMascot />
        </div>
      </div>
    </section>
  )
}
