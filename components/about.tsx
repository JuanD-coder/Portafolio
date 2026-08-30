"use client"

import type { CSSProperties } from "react"
import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { bio, fetchData, profile } from "@/lib/content"

export function About() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader command="whoami" title="Sobre mí" note="Quién escribe el código" />

      {/* Sección deliberadamente ligera: sin marco pesado ni sombra sólida.
          Los paneles gruesos se reservan para el hero y los proyectos. */}
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7" data-reveal style={{ "--reveal-delay": "60ms" } as CSSProperties}>
          <p className="font-display text-2xl leading-snug text-white sm:text-3xl">{bio[0]}</p>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-dim">
            {bio.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* neofetch: el formato en el que un usuario de Arch se presenta. */}
        <div
          className="lg:col-span-5"
          data-reveal
          style={{ "--reveal-delay": "140ms" } as CSSProperties}
        >
          <div className="panel relative p-6" data-weight="quiet">
            <p className="font-bold text-mag">
              {profile.handle.toLowerCase()}
              <span className="text-white">@</span>
              <span className="text-cyan">arch</span>
            </p>
            <hr className="my-3 border-border" />
            <dl className="space-y-1.5 text-sm">
              {fetchData.map(([key, value]) => (
                <div key={key} className="flex gap-3">
                  <dt className="w-20 shrink-0 font-bold text-cyan">{key}</dt>
                  <dd className="text-white">{value}</dd>
                </div>
              ))}
            </dl>
            <ul aria-hidden="true" className="mt-5 flex gap-1.5">
              {["#000000", "#ff4d4d", "#3ddc84", "#ffd23f", "#4285f4", "#ff00ff", "#00ffff", "#ffffff"].map(
                (c) => (
                  <li
                    key={c}
                    className="h-5 w-5 border border-border"
                    style={{ background: c }}
                  />
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
