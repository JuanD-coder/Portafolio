"use client"

import type { CSSProperties } from "react"
import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { useReveal } from "@/hooks/use-reveal"
import { skillGroups } from "@/lib/content"
import { TechIcon, techColor } from "./tech-icon"

/**
 * Estructura de `develop`: un módulo con la mascota y el stack completo.
 *
 * Lo que cambia respecto a develop es el tratamiento, no el esqueleto: los
 * 17 <img> de img.shields.io pasan a texto agrupado por función — eran 17
 * peticiones externas y 17 colores de marca ajenos peleando entre sí — y el
 * módulo lleva barra de título, como el resto de piezas del sistema.
 */

/* Sin rombos de "nivel" por grupo: contaban ítems, pero un reclutador los
   lee como porcentaje de dominio, el mismo problema de las barras de skills. */

export function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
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
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const color = techColor(item)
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
                              "--fill-color": color ?? "var(--cyan)",
                              borderColor: color ? `${color}55` : undefined,
                            } as CSSProperties
                          }
                        >
                          <TechIcon name={item} className="h-4 w-4 transition-colors group-hover/chip:fill-black group-hover/chip:text-black" />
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
