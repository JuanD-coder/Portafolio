"use client"

import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { learning, skillGroups } from "@/lib/content"

/**
 * Medidor de ranuras, calcado del Spells.svelte de kimu: rombos rellenos
 * para lo ocupado, huecos para lo libre.
 */
function Slots({ used, total }: { used: number; total: number }) {
  return (
    <span className="flex shrink-0 items-center gap-1" aria-label={`${used} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="diamond"
          {...(i < used ? { "data-filled": "" } : {})}
        />
      ))}
    </span>
  )
}

function Chip({ children, dashed }: { children: string; dashed?: boolean }) {
  return (
    <li
      className={
        dashed
          ? "border-2 border-dashed border-mag/60 px-2.5 py-1 text-sm font-bold text-mag"
          : "fill-up border-2 border-border px-2.5 py-1 text-sm font-bold text-white hover:border-mag hover:text-black"
      }
    >
      {children}
    </li>
  )
}

export function Skills() {
  const ref = useReveal<HTMLElement>()
  const most = Math.max(...skillGroups.map((g) => g.items.length))
  const [langs, android, backend, tooling] = skillGroups

  /* El orden del DOM es el que hace cerrar la rejilla de 4 columnas:
       fila 1 → Lenguajes(1) · Android(2) · Mascota(1)
       fila 2 → Backend(2)   · Entorno(1) · Sin equipar(1)
     Antes se renderaban los cuatro grupos seguidos y todos pedían dos
     columnas, así que salía una tabla de 2x3 en lugar de un bento. */
  const groupSlot = (g: (typeof skillGroups)[number]) => (
    <div key={g.label} data-span={g.span} data-slot>
      <header>
        <span>{g.label}</span>
        <Slots used={g.items.length} total={most} />
      </header>
      <div className="slot-body">
        <p className="text-sm text-dim">{g.hint}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {g.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </div>
    </div>
  )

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

      <div className="bento" data-reveal>
        {groupSlot(langs)}
        {groupSlot(android)}

        {/* La mascota es una ranura más: mismo marco, misma barra de título.
            Deja de flotar en un hueco y pasa a ocupar su casilla. */}
        <div data-slot>
          <header>
            <span>droid</span>
            <span aria-hidden="true" className="diamond" data-filled />
          </header>
          <div className="slot-body grid place-items-center">
            <AndroidMascot />
          </div>
        </div>

        {groupSlot(backend)}
        {groupSlot(tooling)}

        {/* Borde discontinuo y rombos huecos: todavía no está equipado. La
            diferencia de tratamiento hace el trabajo sin explicarla. */}
        <div data-slot data-accent="mag">
          <header>
            <span>sin equipar</span>
            <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
              {learning.map((l) => (
                <span key={l} className="diamond" />
              ))}
            </span>
          </header>
          <div className="slot-body">
            <p className="text-sm text-dim">Aprendiendo ahora mismo</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {learning.map((item) => (
                <Chip key={item} dashed>
                  {item}
                </Chip>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
