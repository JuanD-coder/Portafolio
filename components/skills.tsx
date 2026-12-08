"use client"

import type { CSSProperties } from "react"
import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { skillGroups } from "@/lib/content"
import { brandIcons } from "@/lib/skill-icons"
import { Braces, Database, type LucideIcon } from "lucide-react"

/** SQL y REST no son marcas: no hay logo que tomar prestado, así que van con
 *  un ícono genérico en vez de quedarse con el rombo de relleno. */
const genericIcons: Record<string, LucideIcon> = { SQL: Database, REST: Braces }

/**
 * Estructura de `develop`: un módulo con la mascota y el stack completo.
 *
 * Lo que cambia respecto a develop es el tratamiento, no el esqueleto: los
 * 17 <img> de img.shields.io pasan a texto agrupado por función — eran 17
 * peticiones externas y 17 colores de marca ajenos peleando entre sí — y el
 * módulo lleva barra de título, como el resto de piezas del sistema.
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
        command="ls ~/skills"
        title="Skills"
        note="Con qué trabajo"
        accent="cyan"
      />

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
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-stretch lg:gap-12">
            <div className="h-56 w-44 shrink-0 sm:h-64 sm:w-56 lg:h-auto lg:w-80">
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
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const brand = brandIcons[item]
                      const Generic = genericIcons[item]
                      return (
                        <li
                          key={item}
                          // El relleno sube en el color de la marca al pasar
                          // por encima: el color está, pero como recompensa
                          // al interactuar, no como 20 pastillas de colores
                          // peleándose por la atención a la vez.
                          className="fill-up group/chip flex items-center gap-2 border-2 border-border px-2.5 py-1.5 text-sm font-bold text-white hover:text-black"
                          style={
                            {
                              "--fill-color": brand?.color ?? "var(--cyan)",
                              borderColor: brand ? `${brand.color}55` : undefined,
                            } as CSSProperties
                          }
                        >
                          {brand ? (
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 transition-colors group-hover/chip:fill-black"
                              style={{ fill: brand.color }}
                            >
                              <path d={brand.path} />
                            </svg>
                          ) : Generic ? (
                            <Generic aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan group-hover/chip:text-black" />
                          ) : (
                            <span aria-hidden="true" className="diamond shrink-0 text-dim" data-filled />
                          )}
                          {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
