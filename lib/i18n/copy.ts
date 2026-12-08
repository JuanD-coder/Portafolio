import { en } from "./en"
import { es, type Copy } from "./es"

export type Locale = "es" | "en"

/** Sin "use client": el servidor (layouts, metadatos, OG) también lo lee. */
export const copy: Record<Locale, Copy> = { es, en }

/** Ruta de cada idioma: `/` es español y `/en` inglés. */
export const PATHS: Record<Locale, string> = { es: "/", en: "/en" }
