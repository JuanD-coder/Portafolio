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
  const color = accent === "cyan" ? "var(--cyan)" : "var(--mag)"

  return (
    <header className="mb-10" data-reveal>
      {/* Barra de comando a sangre: bloque sólido, sin radio y sin
          transición. Es el gesto brutalista que abre cada sección. */}
      <div
        className="flex flex-wrap items-center justify-between gap-x-4 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black"
        style={{ background: color }}
      >
        <span>$ {command}</span>
        {note && <span className="opacity-70">{note}</span>}
      </div>

      <h2
        className="title-hard mt-5 font-display text-5xl font-bold uppercase leading-[0.85] text-white sm:text-6xl lg:text-7xl"
        data-accent={accent}
      >
        {title}
      </h2>

      {/* Regla de guiones medidos en lugar de un borde sólido: marca la
          separación sin sumar otra línea gruesa a la página. */}
      <div
        aria-hidden="true"
        className="rule-dash mt-4"
        style={{ "--dash-color": color } as CSSProperties}
      />
    </header>
  )
}
