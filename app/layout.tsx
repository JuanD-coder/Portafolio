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

/* Esto es lo que se ve en Google y en la vista previa al pegar el enlace en
   LinkedIn: tiene que decir lo mismo que el hero, no el perfil de hace dos años. */
const title = "Juan David — Ingeniero de software / IA"
const description =
  "Sistemas web, apps Android y agentes con LLMs en producción. Next.js, Python, FastAPI, Kotlin y Supabase. Desde Colombia."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "es_CO" },
  twitter: { card: "summary_large_image", title, description },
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
