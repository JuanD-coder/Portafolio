import { ImageResponse } from "next/og"

/* Vista previa al compartir el enlace (LinkedIn, WhatsApp, Slack). Sin ella
   el enlace sale como texto plano. Misma paleta que el sitio. */
export const alt = "Juan David — Ingeniero de software / IA"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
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
        <div style={{ fontSize: 40, color: "#4fe3e3", marginTop: 8 }}>Ingeniero de software / IA</div>
        <div style={{ fontSize: 28, color: "#a099b0", marginTop: 32 }}>
          Web · Android · Agentes con LLMs — Colombia
        </div>
      </div>
    ),
    size,
  )
}
