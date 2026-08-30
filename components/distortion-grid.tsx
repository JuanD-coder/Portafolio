"use client"

import { useEffect, useRef } from "react"

/**
 * Rejilla de fondo que se deforma alrededor del cursor.
 * Se renderiza a media resolución a propósito, para que salga pixelada
 * (la referencia es la grid de 109ichiki.com).
 *
 * El bucle solo dibuja cuando hay algo que cambiar: si el cursor está quieto
 * y no hay glitch pendiente, el frame se salta. Antes repintaba miles de
 * segmentos 60 veces por segundo de forma permanente.
 */
export function DistortionGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    const RES = 0.5
    const GRID = 40 * RES
    const RADIUS = 250 * RES
    const STRENGTH = 80 * RES
    const STEP = 10 * RES

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    const mouse = { x: -2000, y: -2000, tx: -2000, ty: -2000 }
    let time = 0
    let glitchUntil = 0
    let nextGlitch = 0
    let dirty = true
    let frame = 0

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * RES)
      canvas.height = Math.floor(window.innerHeight * RES)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      dirty = true
    }

    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX * RES
      mouse.ty = e.clientY * RES
      dirty = true
    }

    const distort = (x: number, y: number, glitching: boolean) => {
      const dx = x - mouse.x
      const dy = y - mouse.y
      const dist = Math.hypot(dx, dy)
      const factor = dist < RADIUS ? Math.pow(1 - dist / RADIUS, 1.5) : 0

      let ox = 0
      let oy = 0
      if (factor > 0) {
        const wave = Math.sin(dist * 0.05 - time * 8) * (8 * factor)
        ox = (dx / (dist || 1)) * factor * STRENGTH + wave
        oy = (dy / (dist || 1)) * factor * STRENGTH + wave
      }
      const shake = glitching ? 4 : 0
      return {
        x: x + ox + (shake ? (Math.random() - 0.5) * shake : 0),
        y: y + oy + (shake ? (Math.random() - 0.5) * shake : 0),
        factor,
      }
    }

    const render = (glitching: boolean) => {
      const cw = canvas.width
      const ch = canvas.height

      ctx.fillStyle = "#0b090f"
      ctx.fillRect(0, 0, cw, ch)
      ctx.lineWidth = 1
      ctx.imageSmoothingEnabled = false

      for (let y = -GRID; y <= ch + GRID; y += GRID) {
        ctx.beginPath()
        const start = distort(-GRID, y, glitching)
        ctx.moveTo(start.x, start.y)
        for (let x = -GRID; x <= cw + GRID; x += STEP) {
          const p = distort(x, y, glitching)
          ctx.lineTo(p.x, p.y)
        }
        ctx.strokeStyle = glitching ? "rgba(79,227,227,0.28)" : "rgba(237,233,242,0.09)"
        ctx.stroke()
      }

      for (let x = -GRID; x <= cw + GRID; x += GRID) {
        ctx.beginPath()
        const start = distort(x, -GRID, glitching)
        ctx.moveTo(start.x, start.y)
        for (let y = -GRID; y <= ch + GRID; y += STEP) {
          const p = distort(x, y, glitching)
          ctx.lineTo(p.x, p.y)
        }
        ctx.strokeStyle = glitching ? "rgba(240,79,180,0.28)" : "rgba(237,233,242,0.09)"
        ctx.stroke()
      }

      for (let y = 0; y <= ch; y += GRID) {
        for (let x = 0; x <= cw; x += GRID) {
          const p = distort(x, y, glitching)
          if (p.factor > 0.7) {
            ctx.fillStyle = p.factor > 0.9 ? "#4fe3e3" : "rgba(237,233,242,0.4)"
            ctx.fillRect(p.x - 1, p.y - 1, 2, 2)
          }
        }
      }
    }

    const draw = (t: number) => {
      frame = requestAnimationFrame(draw)
      time = t / 1000

      if (t > nextGlitch) {
        glitchUntil = t + 90
        nextGlitch = t + 2500 + Math.random() * 4000
        dirty = true
      }
      const glitching = t < glitchUntil

      // Amortiguación hacia el cursor. Mientras se mueva, sigue habiendo trabajo.
      const dx = mouse.tx - mouse.x
      const dy = mouse.ty - mouse.y
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        mouse.x += dx * 0.12
        mouse.y += dy * 0.12
        dirty = true
      }

      if (!dirty && !glitching) return
      dirty = glitching
      render(glitching)
    }

    resize()
    window.addEventListener("resize", resize)

    if (reduced.matches) {
      render(false)
      return () => window.removeEventListener("resize", resize)
    }

    window.addEventListener("mousemove", onMove, { passive: true })

    // Con la pestaña oculta el navegador ya congela rAF, pero al volver
    // conviene un repintado limpio.
    const onVisibility = () => {
      if (!document.hidden) dirty = true
    }
    document.addEventListener("visibilitychange", onVisibility)

    frame = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("visibilitychange", onVisibility)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-50 pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  )
}
