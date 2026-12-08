import { ImageResponse } from "next/og"
import { copy, type Locale } from "@/lib/i18n/copy"

export const ogSize = { width: 1200, height: 630 }

/* Vista previa al compartir el enlace (LinkedIn, WhatsApp, Slack). Sin ella
   el enlace sale como texto plano. Misma paleta que el sitio. */
export function ogImage(locale: Locale) {
  const { ogRole, ogTagline } = copy[locale].meta
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0b090f",
          border: "16px solid #4fe3e3",
          color: "#ffffff",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 28, color: "#f04fb4", letterSpacing: 4 }}>{"> whoami"}</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>JUAN DAVID</div>
        <div style={{ fontSize: 40, color: "#4fe3e3", marginTop: 8 }}>{ogRole}</div>
        <div style={{ fontSize: 28, color: "#a099b0", marginTop: 32 }}>{ogTagline}</div>
      </div>
    ),
    ogSize,
  )
}
