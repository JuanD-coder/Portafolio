import type { Metadata } from "next"
import { copy, PATHS, type Locale } from "@/lib/i18n/copy"

export const viewport = {
  themeColor: "#0b090f",
  colorScheme: "dark",
}

/** Metadatos de cada idioma. `alternates` apunta en ambos sentidos
 *  (hreflang) y cada página es su propia canónica. */
export function pageMetadata(locale: Locale): Metadata {
  const { title, description, ogLocale } = copy[locale].meta
  return {
    title,
    description,
    alternates: { canonical: PATHS[locale], languages: { es: PATHS.es, en: PATHS.en } },
    openGraph: { title, description, type: "website", locale: ogLocale },
    twitter: { card: "summary_large_image", title, description },
  }
}
