import type { ReactNode } from "react"
import { Pixelify_Sans, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { DistortionGrid } from "@/components/distortion-grid"
import { copy, type Locale } from "@/lib/i18n/copy"
import { LocaleProvider } from "@/lib/i18n"
import "../app/globals.css"

/* Dos voces, dos trabajos. Pixelify era antes la fuente de TODO, incluido el
   cuerpo de texto a 10px; ahora es solo display. El texto y los datos van en
   una mono de verdad, que es lo que la estética de terminal siempre prometió. */
const display = Pixelify_Sans({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
})

const mono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
})

/** Documento completo (`<html lang>` incluido) de un idioma. Los dos layouts
 *  raíz, `/` y `/en`, solo se diferencian en el `locale` que le pasan. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale}>
      <body className={`${display.variable} ${mono.variable} font-sans antialiased`}>
        <LocaleProvider locale={locale}>
          <a
            href="#hero"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:bg-line focus:px-4 focus:py-2 focus:font-bold focus:text-black"
          >
            {copy[locale].skip}
          </a>

          <DistortionGrid />
          {children}
        </LocaleProvider>

        {/* Capa CRT, encima de todo y siempre inerte al puntero. */}
        <div className="outer-frame" aria-hidden="true" />
        <div className="crt-scanlines" aria-hidden="true" />
        <div className="crt-vignette" aria-hidden="true" />
        <div className="crt-bar" aria-hidden="true" />

        <Analytics />
      </body>
    </html>
  )
}
