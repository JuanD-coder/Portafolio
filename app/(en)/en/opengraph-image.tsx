import { ogImage, ogSize } from "@/lib/og"

export const alt = "Juan David — Software / AI Engineer"
export const size = ogSize
export const contentType = "image/png"

export default function OpengraphImage() {
  return ogImage("en")
}
