import { ArrowLeftRight, Bot, Braces, Database, FileText, Sparkles, type LucideIcon } from "lucide-react"
import { brandIcons } from "@/lib/skill-icons"

/** Lo que no es una marca (SQL, REST, "LLMs" en general, librerías sin logo)
 *  va con un ícono genérico en vez de quedarse sin nada. */
const genericIcons: Record<string, LucideIcon> = {
  SQL: Database,
  REST: Braces,
  LLMs: Sparkles,
  WebSocket: ArrowLeftRight,
  pdfmake: FileText,
  jsPDF: FileText,
  Apify: Bot,
}

/** Color de marca de una tecnología, para teñir el borde o el relleno del chip. */
export const techColor = (name: string) => brandIcons[name]?.color

/**
 * Logo de una tecnología. El mismo en la sección de skills y en el stack de
 * cada proyecto: un reclutador reconoce el logo antes de leer el nombre, y
 * si los dos sitios no coinciden lo que se lee es descuido.
 */
export function TechIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const brand = brandIcons[name]
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} style={{ fill: brand.color }}>
        <path d={brand.path} />
      </svg>
    )
  }
  const Generic = genericIcons[name]
  if (Generic) return <Generic aria-hidden="true" className={`shrink-0 text-cyan ${className}`} />
  return <span aria-hidden="true" className="diamond shrink-0 text-dim" data-filled />
}
