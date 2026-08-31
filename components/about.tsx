"use client"

import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { FileText, MonitorCog, Target } from "lucide-react"
import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { bio, fetchData, patterns, profile, stats } from "@/lib/content"

/**
 * Pantalla de personaje, calcada de la estructura de /about de
 * underground.kimu.moe: una caja de altura fija con borde duro, la columna
 * del personaje a la izquierda, un riel vertical de pestañas con iconos y un
 * panel de contenido que scrollea por dentro.
 *
 * Lo que kimu no tiene y aquí sí: el riel es un tablist ARIA de verdad, con
 * navegación por flechas. Sus botones son <button aria-label> sueltos, que
 * funcionan con lector de pantalla pero no se recorren como un grupo.
 */

const TABS = [
  { id: "presentacion", label: "Presentación", Icon: FileText },
  { id: "setup", label: "Setup", Icon: MonitorCog },
  { id: "enfoque", label: "Enfoque", Icon: Target },
] as const

type TabId = (typeof TABS)[number]["id"]

export function About() {
  const ref = useReveal<HTMLElement>()
  const [active, setActive] = useState<TabId>("presentacion")
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const rows = stats()

  // Flechas para recorrer el riel, con vuelta al principio. Es lo que un
  // tablist debe hacer y lo que un teclado espera.
  const onKeyDown = (e: ReactKeyboardEvent, index: number) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (index + delta + TABS.length) % TABS.length
    setActive(TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader command="cat README.md" title="Readme" note="Quién escribe el código" />

      <div
        className="flex flex-col border-2 border-line bg-panel lg:min-h-[28rem] lg:flex-row"
        data-reveal
      >
        {/* ---- Columna del personaje ---- */}
        <div className="flex shrink-0 flex-col gap-4 border-b-2 border-line p-5 lg:w-64 lg:border-b-0 lg:border-r-2">
          <div className="grid aspect-square w-full place-items-center border-2 border-border bg-void lg:aspect-auto lg:min-h-56 lg:flex-1">
            {profile.portrait ? (
              <img
                src={profile.portrait}
                alt={`Retrato de ${profile.name}`}
                className="h-full w-full object-cover [image-rendering:pixelated]"
              />
            ) : (
              // Marco vacío en vez de una imagen prestada. En content.ts hay
              // un campo `portrait` esperando una foto, avatar o chibi.
              <p className="px-4 text-center text-xs uppercase tracking-[0.2em] text-dim">
                retrato
                <br />
                pendiente
              </p>
            )}
          </div>

          <p className="sep text-xs">
            <span aria-hidden="true" className="diamond" data-filled />
          </p>

          <div className="stats text-sm">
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
        </div>

        {/* ---- Riel de pestañas ---- */}
        <div
          role="tablist"
          aria-label="Secciones de la ficha"
          aria-orientation="vertical"
          className="flex shrink-0 border-b-2 border-line lg:flex-col lg:border-b-0 lg:border-r-2"
        >
          {TABS.map((tab, i) => {
            const selected = active === tab.id
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                title={tab.label}
                className={`grid flex-1 place-content-center border-line p-3.5 transition-colors lg:flex-none ${
                  i < TABS.length - 1 ? "border-r-2 lg:border-b-2 lg:border-r-0" : ""
                } ${
                  selected
                    ? "bg-line text-black shadow-[inset_0_-4px_0_var(--mag)] lg:shadow-[inset_4px_0_0_var(--mag)]"
                    : "text-dim hover:bg-line/10 hover:text-white"
                }`}
              >
                <tab.Icon className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* ---- Panel ---- */}
        <div
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          tabIndex={0}
          className="flex min-w-0 flex-1 flex-col gap-4 p-6 sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-dim">
            {TABS.find((t) => t.id === active)?.label}
          </p>

          {active === "presentacion" && (
            <>
              <p className="font-display text-2xl leading-tight text-white sm:text-3xl">{bio[0]}</p>
              <div className="reading space-y-4 text-base text-dim">
                {bio.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </>
          )}

          {active === "setup" && (
            <>
              <p className="text-sm font-bold text-mag">
                {profile.handle.toLowerCase()}
                <span className="text-white">@</span>
                <span className="text-cyan">arch</span>
              </p>
              <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                {fetchData.map(([key, value]) => (
                  <div key={key} className="flex gap-3">
                    <dt className="w-16 shrink-0 font-bold text-cyan">{key}</dt>
                    <dd className="min-w-0 text-white">{value}</dd>
                  </div>
                ))}
              </dl>
              {/* Los ocho colores de una terminal. Aquí el amarillo es
                  correcto: es la paleta ANSI, no un acento de la marca. */}
              <ul aria-hidden="true" className="mt-2 flex gap-1.5">
                {["#0b090f", "#ff4d4d", "#3ddc84", "#ffd23f", "#4285f4", "#f04fb4", "#4fe3e3", "#ede9f2"].map(
                  (c) => (
                    <li key={c} className="h-4 w-4 border border-border" style={{ background: c }} />
                  ),
                )}
              </ul>
            </>
          )}

          {active === "enfoque" && (
            <ul className="space-y-3 text-base text-dim">
              {patterns.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span aria-hidden="true" className="diamond mt-1.5 shrink-0 text-mag" data-filled />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
