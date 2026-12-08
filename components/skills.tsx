"use client"

import type { CSSProperties } from "react"
import { SectionHeader } from "./section-header"
import { AndroidMascot } from "./android-mascot"
import { TechIcon, techColor } from "./tech-icon"
import { useReveal } from "@/hooks/use-reveal"
import { skillGroups } from "@/lib/content"

/**
 * Un módulo con la mascota y el stack completo, agrupado por función.
 *
 * Compacto a propósito: el droide tiene un tamaño fijo en vez de estirarse a
 * la altura de la grilla, y cada grupo es una etiqueta corta más sus chips.
 * Antes cada grupo llevaba un título de 34 px y la grilla dejaba bloques
 * vacíos; la información es la misma en la mitad de alto.
 *
 * Sin rombos de "nivel" por grupo: un reclutador los lee como porcentaje de
 * dominio, el mismo problema de las barras de skills.
 */
export function Skills() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader command="ls ~/skills" title="Skills" note="Con qué trabajo" accent="cyan" />

      <div className="window" data-reveal>
        <div className="window-bar">
          <span>core_stack</span>
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="diamond" data-filled />
            <span className="diamond" data-filled />
            <span className="diamond" />
          </span>
        </div>

        <div className="window-body flex flex-col items-center gap-6 bg-panel p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="h-52 w-44 shrink-0 sm:h-60 sm:w-52">
            <AndroidMascot />
          </div>

          <div className="grid w-full min-w-0 flex-1 gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.label} className="min-w-0">
                <h3 className="border-b border-border pb-1.5 text-xs font-bold uppercase tracking-[0.2em] text-mag">
                  {group.label}
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const color = techColor(item)
                    return (
                      <li
                        key={item}
                        // El relleno sube en el color de la marca al pasar
                        // por encima: el color es recompensa al interactuar,
                        // no 30 pastillas de colores peleando a la vez.
                        className="fill-up group/chip flex items-center gap-1.5 border-2 border-border px-2 py-1 text-xs font-bold text-white hover:text-black"
                        style={
                          {
                            "--fill-color": color ?? "var(--cyan)",
                            borderColor: color ? `${color}55` : undefined,
                          } as CSSProperties
                        }
                      >
                        <TechIcon name={item} className="h-3.5 w-3.5 group-hover/chip:text-black" />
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
    </section>
  )
}
