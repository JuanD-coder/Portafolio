import { tickerItems } from "@/lib/content"

/**
 * Franja de texto en marcha. Es el gesto más de web brutalista de la página
 * y encaja con el encuadre: si el sitio es una máquina, esta es su barra de
 * estado. El contenido se duplica porque el bucle desplaza un 50%: la
 * segunda copia entra justo cuando la primera sale.
 */
export function Ticker() {
  const line = [...tickerItems, ...tickerItems]

  return (
    <div className="ticker" aria-hidden="true">
      <div>
        {line.map((item, i) => (
          <span key={i}>
            {item}
            <span className="px-4">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
