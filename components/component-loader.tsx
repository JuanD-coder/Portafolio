"use client"

import { useLocale } from "@/lib/i18n"

/** Fallback de <Suspense> mientras se resuelve el chunk de una sección.
 *  Reserva altura para que la carga no desplace lo que ya está en pantalla. */
export function ComponentLoader({ name }: { name: string }) {
  const { t } = useLocale()

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="w-full max-w-sm border-2 border-border p-6" role="status">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan">
          {t.loader.loading} {name}
        </p>
        <div className="mt-4 h-3 border-2 border-border">
          <div className="animate-loading-bar h-full bg-mag" />
        </div>
      </div>
    </div>
  )
}
