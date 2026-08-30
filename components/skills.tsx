"use client"

import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { learning, skillGroups } from "@/lib/content"

/**
 * Medidor de ranuras, calcado del Spells.svelte de kimu: rombos rellenos
 * para lo ocupado, huecos para lo libre. Da una lectura de un vistazo que
 * un número suelto no da.
 */
function Slots({ used, total }: { used: number; total: number }) {
  return (
    <span className="flex shrink-0 items-center gap-1" aria-label={`${used} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="diamond text-cyan"
          {...(i < used ? { "data-filled": "" } : {})}
        />
      ))}
    </span>
  )
}

export function Skills() {
  const ref = useReveal<HTMLElement>()
  const most = Math.max(...skillGroups.map((g) => g.items.length))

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
            <div className="flex items-center justify-between gap-3">
              <span className="badge">{group.label}</span>
              <Slots used={group.items.length} total={most} />
            </div>
            <p className="mt-3 text-sm text-dim">{group.hint}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="fill-up border-2 border-border px-2.5 py-1 text-sm font-bold text-white hover:border-mag hover:text-black"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Ranura de aprendizaje: borde discontinuo y rombos huecos porque
            todavía no está equipado. La diferencia de tratamiento hace el
            trabajo, sin necesidad de explicarla. */}
        <div data-span="wide half">
          <div className="flex items-center justify-between gap-3">
            <span className="badge" style={{ background: "var(--mag)", color: "#0b090f" }}>
              sin equipar
            </span>
            <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
              {learning.map((l) => (
                <span key={l} className="diamond text-mag" />
              ))}
            </span>
          </div>
          <p className="mt-3 text-sm text-dim">Aprendiendo ahora mismo</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {learning.map((item) => (
              <li
                key={item}
                className="border-2 border-dashed border-mag/60 px-2.5 py-1 text-sm font-bold text-mag"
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
