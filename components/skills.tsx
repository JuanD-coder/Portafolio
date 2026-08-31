"use client"

import type { CSSProperties } from "react"
import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { learning, patterns, skillGroups } from "@/lib/content"

/**
 * Vuelve a la estructura de `develop`, que estaba mejor resuelta: un módulo
 * principal con la mascota y todo el stack, y dos cajas de apoyo debajo.
 *
 * Lo que cambia es el tratamiento, no el esqueleto:
 * - Los 17 <img> de img.shields.io pasan a texto agrupado por función. Eran
 *   17 peticiones externas y 17 colores de marca ajenos peleando entre sí.
 * - El módulo lleva barra de título, como el resto de piezas del sistema.
 * - Cada grupo declara cuántas piezas tiene con el medidor de rombos.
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

      {/* ---- Módulo principal ---- */}
      <div className="window" data-reveal>
        <div className="window-bar">
          <span>core_stack</span>
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="diamond" data-filled />
            <span className="diamond" data-filled />
            <span className="diamond" />
          </span>
        </div>

        <div className="window-body bg-panel p-6 sm:p-8">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-12">
            <div className="shrink-0">
              <AndroidMascot />
            </div>

            <div className="grid min-w-0 flex-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.label} className="min-w-0">
                  <h3 className="flex items-center justify-between gap-3 border-b-2 border-border pb-2">
                    <span className="font-display text-xl font-bold uppercase text-white">
                      {group.label}
                    </span>
                    <Slots used={group.items.length} total={most} />
                  </h3>
                  <p className="mt-2 text-sm text-dim">{group.hint}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="fill-up border-2 border-border px-2.5 py-1 text-sm font-bold text-white hover:border-cyan hover:text-black"
                        style={{ "--fill-color": "var(--cyan)" } as CSSProperties}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---- Cajas de apoyo. Borde discontinuo, como en develop: son
             contexto, no inventario. ---- */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div
          className="border-2 border-dashed border-border p-6"
          data-reveal
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-cyan">Cómo trabajo</h3>
          <ul className="mt-4 space-y-2.5 text-base text-dim">
            {patterns.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span aria-hidden="true" className="diamond mt-1.5 shrink-0 text-cyan" data-filled />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="border-2 border-dashed border-mag/50 p-6"
          data-reveal
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >
          <h3 className="flex items-center justify-between gap-3 text-sm font-bold uppercase tracking-[0.2em] text-mag">
            Sin equipar
            <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
              {learning.map((l) => (
                <span key={l} className="diamond" />
              ))}
            </span>
          </h3>
          <p className="mt-4 text-sm text-dim">Aprendiendo ahora mismo</p>
          <ul className="mt-3 flex flex-wrap gap-2">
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
      </div>
    </section>
  )
}
