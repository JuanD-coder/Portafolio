/**
 * Bugdroid en malla de alambre, con la línea de escaneo recorriéndolo.
 *
 * La malla no está dibujada trazo a trazo: se recorta una rejilla completa
 * contra la silueta del droide (`clipPath`). Las horizontales rectas leen
 * como paralelos y las elipses concéntricas como meridianos, así que la
 * cúpula sale curva sin tener que calcular un solo arco a mano.
 *
 * Sin JavaScript: el parpadeo y el barrido son animaciones CSS, así que el
 * componente se renderiza en el servidor y no monta ningún intervalo.
 */

const GREEN = "#3ddc84"

/** Paralelos: rectas cada 9px sobre todo el alto. */
const LATITUDES = Array.from({ length: 25 }, (_, i) => 8 + i * 9)
/** Meridianos rectos para cuerpo, brazos y piernas. */
const MERIDIANS = Array.from({ length: 17 }, (_, i) => 12 + i * 11)
/** Meridianos curvos: elipses concéntricas que el recorte deja solo sobre la cúpula. */
const DOME_RX = [8, 17, 26, 35, 43]

export function AndroidMascot() {
  return (
    <div className="droid relative w-36 sm:w-44">
      <svg
        viewBox="0 0 200 232"
        className="h-auto w-full"
        role="img"
        aria-label="Mascota de Android dibujada como malla de alambre"
      >
        <defs>
          {/* La silueta. Se usa dos veces: como recorte de la malla y como
              recorte de la línea de barrido. */}
          <clipPath id="droid-body">
            <path d="M54 80a46 46 0 0 1 92 0Z" />
            <rect x="54" y="86" width="92" height="104" rx="10" />
            <rect x="26" y="88" width="21" height="76" rx="10.5" />
            <rect x="153" y="88" width="21" height="76" rx="10.5" />
            <rect x="71" y="186" width="21" height="44" rx="10.5" />
            <rect x="108" y="186" width="21" height="44" rx="10.5" />
          </clipPath>
        </defs>

        <g className="droid-mesh" stroke={GREEN} fill="none">
          {/* Antenas: fuera del recorte, son trazos sueltos. */}
          <g strokeWidth="2.5" strokeLinecap="round">
            <line x1="70" y1="46" x2="57" y2="20" />
            <line x1="130" y1="46" x2="143" y2="20" />
          </g>

          {/* Contorno */}
          <g strokeWidth="2">
            <path d="M54 80a46 46 0 0 1 92 0Z" />
            <rect x="54" y="86" width="92" height="104" rx="10" />
            <rect x="26" y="88" width="21" height="76" rx="10.5" />
            <rect x="153" y="88" width="21" height="76" rx="10.5" />
            <rect x="71" y="186" width="21" height="44" rx="10.5" />
            <rect x="108" y="186" width="21" height="44" rx="10.5" />
          </g>

          {/* Malla, recortada contra la silueta */}
          <g clipPath="url(#droid-body)" strokeWidth="1" opacity="0.55">
            {LATITUDES.map((y) => (
              <line key={`lat-${y}`} x1="0" y1={y} x2="200" y2={y} />
            ))}
            {MERIDIANS.map((x) => (
              <line key={`mer-${x}`} x1={x} y1="0" x2={x} y2="232" />
            ))}
            {DOME_RX.map((rx) => (
              <ellipse key={`dome-${rx}`} cx="100" cy="80" rx={rx} ry="46" />
            ))}
          </g>

          {/* Línea de barrido: la firma de la referencia. Recortada también,
              así que solo existe sobre el droide. */}
          <g clipPath="url(#droid-body)">
            <rect className="droid-scan" x="0" width="200" height="3" fill={GREEN} y="0" />
          </g>

          {/* Ojos */}
          <g className="droid-eyes" fill={GREEN} stroke="none">
            <circle cx="80" cy="58" r="4" />
            <circle cx="120" cy="58" r="4" />
          </g>
        </g>
      </svg>
    </div>
  )
}
