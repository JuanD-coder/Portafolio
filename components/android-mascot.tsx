/**
 * Bugdroid en malla de alambre, con la línea de escaneo recorriéndolo.
 *
 * La malla no está dibujada trazo a trazo: se recorta una rejilla completa
 * contra la silueta del droide (`clipPath`), así que basta con generar
 * líneas y elipses y dejar que el recorte las convierta en la forma.
 *
 * Los paralelos de la cúpula sí son elipses calculadas, no rectas: en una
 * esfera, el anillo a la altura `y` tiene radio sqrt(r² − dy²), y aplastarlo
 * en vertical es lo que da la lectura de volumen. Con rectas la cabeza se
 * veía plana.
 *
 * Sin JavaScript: parpadeo y barrido son animaciones CSS, así que el
 * componente se renderiza en el servidor y no monta ningún intervalo.
 */

const GREEN = "#3ddc84"

const DOME = { cx: 100, cy: 80, r: 46 }

/** Paralelos de la cúpula: elipses de radio calculado, aplastadas en vertical. */
const DOME_LATITUDES = [32, 44, 56, 68, 80].map((y) => {
  const dy = DOME.cy - y
  const rx = Math.sqrt(Math.max(DOME.r ** 2 - dy ** 2, 0))
  return { y, rx, ry: rx * 0.3 }
})

/** Meridianos de la cúpula. */
const DOME_MERIDIANS = [9, 18, 27, 35, 42, 46]

/** Rejilla del cuerpo: recta, porque el torso es un prisma, no una esfera. */
const BODY_ROWS = Array.from({ length: 13 }, (_, i) => 92 + i * 8)
const BODY_COLS = Array.from({ length: 11 }, (_, i) => 58 + i * 8.8)

/** Anillos de brazos y piernas, para que lean como cilindros. */
const LIMBS = [
  { cx: 36.5, rx: 10.5, from: 94, to: 160 },
  { cx: 163.5, rx: 10.5, from: 94, to: 160 },
  { cx: 81.5, rx: 10.5, from: 192, to: 226 },
  { cx: 118.5, rx: 10.5, from: 192, to: 226 },
]

const SILHOUETTE = (
  <>
    <path d="M54 80a46 46 0 0 1 92 0Z" />
    <rect x="54" y="86" width="92" height="104" rx="10" />
    <rect x="26" y="88" width="21" height="76" rx="10.5" />
    <rect x="153" y="88" width="21" height="76" rx="10.5" />
    <rect x="71" y="186" width="21" height="44" rx="10.5" />
    <rect x="108" y="186" width="21" height="44" rx="10.5" />
  </>
)

export function AndroidMascot() {
  return (
    <div className="droid w-36 sm:w-44">
      <svg
        viewBox="0 0 200 232"
        className="h-auto w-full"
        role="img"
        aria-label="Mascota de Android dibujada como malla de alambre"
      >
        <defs>
          <clipPath id="droid-body">{SILHOUETTE}</clipPath>
        </defs>

        <g className="droid-mesh" stroke={GREEN} fill="none">
          {/* Antenas: van fuera del recorte, son trazos sueltos. */}
          <g strokeWidth="2.5" strokeLinecap="round">
            <line x1="70" y1="46" x2="57" y2="20" />
            <line x1="130" y1="46" x2="143" y2="20" />
          </g>

          {/* Contorno */}
          <g strokeWidth="2">{SILHOUETTE}</g>

          {/* Malla, recortada contra la silueta */}
          <g clipPath="url(#droid-body)" strokeWidth="0.9" opacity="0.6">
            {DOME_LATITUDES.map(({ y, rx, ry }) => (
              <ellipse key={`dlat-${y}`} cx={DOME.cx} cy={y} rx={rx} ry={ry} />
            ))}
            {DOME_MERIDIANS.map((rx) => (
              <ellipse key={`dmer-${rx}`} cx={DOME.cx} cy={DOME.cy} rx={rx} ry={DOME.r} />
            ))}

            {BODY_ROWS.map((y) => (
              <line key={`row-${y}`} x1="50" y1={y} x2="150" y2={y} />
            ))}
            {BODY_COLS.map((x) => (
              <line key={`col-${x}`} x1={x} y1="84" x2={x} y2="192" />
            ))}

            {LIMBS.map(({ cx, rx, from, to }) =>
              Array.from({ length: Math.round((to - from) / 11) + 1 }, (_, i) => {
                const y = from + i * 11
                return (
                  <ellipse key={`limb-${cx}-${y}`} cx={cx} cy={y} rx={rx} ry={rx * 0.32} />
                )
              }),
            )}
            {LIMBS.map(({ cx, from, to }) => (
              <line key={`limbmid-${cx}`} x1={cx} y1={from - 6} x2={cx} y2={to + 6} />
            ))}
          </g>

          {/* Línea de barrido: la firma de la referencia. Recortada también,
              así que solo existe sobre el droide. */}
          <g clipPath="url(#droid-body)">
            <rect className="droid-scan" x="0" y="0" width="200" height="3" fill={GREEN} />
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
