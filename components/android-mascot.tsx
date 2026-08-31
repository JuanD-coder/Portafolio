"use client"

import dynamic from "next/dynamic"

/**
 * three.js pesa más que todo el resto de la página junta, así que el droide
 * se carga en su propio chunk y solo en el navegador. Mientras llega se
 * reserva su hueco exacto: si no, la sección salta cuando aparece.
 */
const AndroidDroid = dynamic(() => import("./android-droid"), {
  ssr: false,
  loading: () => (
    <div
      className="grid aspect-square w-44 place-items-center border-2 border-dashed border-border sm:w-56"
      role="status"
    >
      <span className="text-xs uppercase tracking-[0.2em] text-dim">cargando droide</span>
    </div>
  ),
})

export function AndroidMascot() {
  return <AndroidDroid />
}
