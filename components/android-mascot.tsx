"use client"

import dynamic from "next/dynamic"
import { useLocale } from "@/lib/i18n"

/**
 * Punto de entrada de la mascota. Sigue el mismo patrón de carga diferida
 * que las secciones en `app/page.tsx`: import dinámico resolviendo el export
 * nombrado.
 *
 * three.js pesa más que el resto de la página junta, así que la
 * implementación 3D va en su propio chunk y solo en el navegador. Mientras
 * llega se reserva su hueco exacto; si no, la sección salta al aparecer.
 */
const AndroidDroid = dynamic(
  () => import("./android-droid").then((m) => ({ default: m.AndroidDroid })),
  {
    ssr: false,
    loading: () => <Loading />,
  },
)

function Loading() {
  const { t } = useLocale()
  return (
    <div
      className="grid h-full w-full place-items-center border-2 border-dashed border-border"
      role="status"
    >
      <span className="text-xs uppercase tracking-[0.2em] text-dim">{t.skills.mascotLoading}</span>
    </div>
  )
}

export function AndroidMascot() {
  return <AndroidDroid />
}
