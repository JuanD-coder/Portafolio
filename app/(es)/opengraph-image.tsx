import { ogImage, ogSize } from "@/lib/og"

export const alt = "Juan David — Ingeniero de software / IA"
export const size = ogSize
export const contentType = "image/png"

export default function OpengraphImage() {
  return ogImage("es")
}
