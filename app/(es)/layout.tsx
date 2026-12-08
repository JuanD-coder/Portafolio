import type { ReactNode } from "react"
import { RootShell } from "@/components/root-shell"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("es")
export { viewport } from "@/lib/seo"

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="es">{children}</RootShell>
}
