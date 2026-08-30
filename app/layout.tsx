import type React from "react"
import type { Metadata } from "next"
import { Pixelify_Sans, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { DistortionGrid } from "@/components/distortion-grid"
import "./globals.css"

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

export const metadata: Metadata = {
  title: "Juan David — Desarrollador Android & Spring Boot",
  description:
    "Desarrollador móvil Android y backend Java con Spring Boot. Aplicaciones nativas en Kotlin y Jetpack Compose, APIs y persistencia del lado del servidor.",
}

export const viewport = {
  themeColor: "#0b090f",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${mono.variable} font-sans antialiased`}>
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:bg-line focus:px-4 focus:py-2 focus:font-bold focus:text-black"
        >
          Saltar al contenido
        </a>

        <DistortionGrid />
        {children}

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
