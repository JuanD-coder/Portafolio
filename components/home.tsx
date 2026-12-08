"use client"

import { Suspense, lazy } from "react"
import { Navigation } from "@/components/navigation"
import { ComponentLoader } from "@/components/component-loader"
import { Hero } from "@/components/hero"
import { SiteFooter } from "@/components/site-footer"
import { useLocale } from "@/lib/i18n"

/* El hero se importa en directo: es lo primero que se ve y meterlo en un
   Suspense solo garantizaba un parpadeo por encima de la mitad de la página.
   El resto sigue en chunks aparte. */
const About = lazy(() => import("@/components/about").then((m) => ({ default: m.About })))
const Skills = lazy(() => import("@/components/skills").then((m) => ({ default: m.Skills })))
const Projects = lazy(() => import("@/components/projects").then((m) => ({ default: m.Projects })))
const Contact = lazy(() => import("@/components/contact").then((m) => ({ default: m.Contact })))

export function Home() {
  const { t } = useLocale()

  return (
    <>
      <Navigation />

      <main>
        {/* <RetroLoader /> retirado del árbol: tapaba el contenido con una
            pantalla de carga que anunciaba "assets pesados" que ya no existen
            (se fueron los 17 badges externos y las fotos de stock). El
            componente sigue en components/retro-loader.tsx si se quiere volver. */}
        <Hero />

        {/* Orden de lectura de un reclutador: primero el trabajo, después con
            qué está hecho y al final quién lo hizo. */}
        <Suspense fallback={<ComponentLoader name={t.loader.projects} />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<ComponentLoader name={t.loader.stack} />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<ComponentLoader name={t.loader.about} />}>
          <About />
        </Suspense>

        <Suspense fallback={<ComponentLoader name={t.loader.contact} />}>
          <Contact />
        </Suspense>
      </main>

      <SiteFooter />
    </>
  )
}
