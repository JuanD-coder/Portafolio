import type { CSSProperties } from "react"

/**
 * Encabezado de sección. El mismo bloque estaba copiado en cuatro archivos
 * con variaciones accidentales; aquí hay una sola versión.
 *
 * `command` es literalmente el comando que nombra la sección: la conceit de
 * terminal encima de la estructura, no encima de la decoración.
 */
export function SectionHeader({
  command,
  title,
  note,
  accent = "mag",
}: {
  command: string
  title: string
  note?: string
  accent?: "mag" | "cyan"
}) {
  return (
    <header className="mb-10" data-reveal>
      <p className="text-sm font-bold tracking-[0.2em] text-dim">
        <span className={accent === "cyan" ? "text-cyan" : "text-mag"}>$</span> {command}
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <h2
          className="title-hard font-display text-4xl font-bold uppercase text-white sm:text-5xl lg:text-6xl"
          data-accent={accent}
        >
          {title}
        </h2>
        {note && (
          <p className="pb-1 text-sm text-dim">{note}</p>
        )}
      </div>
      {/* Regla de guiones medidos en lugar de un borde sólido: marca la
          separación sin sumar otra línea gruesa a la página. */}
      <div
        aria-hidden="true"
        className="rule-dash mt-3"
        style={{ "--dash-color": accent === "cyan" ? "var(--cyan)" : "var(--mag)" } as CSSProperties}
      />
    </header>
  )
}
