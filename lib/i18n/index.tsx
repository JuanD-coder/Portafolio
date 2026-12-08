"use client"

import { createContext, useContext, type ReactNode } from "react"
import { projectData, skillGroupData, type Project, type SkillGroup } from "@/lib/content"
import { copy, type Locale } from "./copy"
import type { Copy } from "./es"

type Value = { locale: Locale; t: Copy; projects: Project[]; skillGroups: SkillGroup[] }

/** Se arma una vez por idioma (no en cada render): datos neutros + texto. */
const build = (locale: Locale): Value => {
  const t = copy[locale]
  return {
    locale,
    t,
    projects: projectData.map((p) => ({ ...p, ...t.projects.data[p.slug] })),
    skillGroups: skillGroupData.map((g) => ({ label: t.skills.groups[g.id], items: g.items })),
  }
}

const VALUES: Record<Locale, Value> = { es: build("es"), en: build("en") }

const LocaleContext = createContext<Value>(VALUES.es)

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={VALUES[locale]}>{children}</LocaleContext.Provider>
}

/** Idioma, texto, proyectos y grupos de skills de la página actual. */
export const useLocale = () => useContext(LocaleContext)
