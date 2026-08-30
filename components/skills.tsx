"use client"

import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { learning, skillGroups } from "@/lib/content"

export function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        command="ls ~/.inventario"
        title="Inventario"
        note="Lo que llevo equipado"
        accent="cyan"
      />

      {/* Antes esto eran 17 imágenes de img.shields.io: 17 peticiones externas,
          17 colores de marca ajenos peleando con la paleta, y cero texto para
          quien no carga imágenes. Ahora son ranuras de inventario. */}
      <div className="bento" data-reveal>
        {skillGroups.map((group) => (
          <div key={group.label} data-span={group.span}>
            <h3 className="flex items-baseline justify-between gap-3">
              <span className="font-display text-xl font-bold uppercase text-white">
                {group.label}
              </span>
              <span className="shrink-0 text-sm text-dim">{group.items.length}</span>
            </h3>
            <p className="mt-1 text-sm text-dim">{group.hint}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="fill-up border-2 border-border px-2.5 py-1 text-sm font-medium text-white hover:border-mag hover:text-black"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Ranura de aprendizaje: borde discontinuo porque todavía no está
            equipado. La diferencia de tratamiento hace el trabajo, sin
            necesidad de explicarla. */}
        <div data-span="wide half">
          <h3 className="font-display text-xl font-bold uppercase text-mag">Sin equipar</h3>
          <p className="mt-1 text-sm text-dim">Aprendiendo ahora mismo</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {learning.map((item) => (
              <li
                key={item}
                className="border-2 border-dashed border-mag/60 px-2.5 py-1 text-sm font-medium text-mag"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-span="wide half" className="flex items-center justify-center">
          <AndroidMascot />
        </div>
      </div>
    </section>
  )
}
