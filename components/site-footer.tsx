"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/lib/content"

/**
 * Salió de dentro de <section id="contact">, donde era semánticamente parte
 * de la sección de contacto. La telemetría falsa (CPU_LOAD 12%, MEM 4.2GB)
 * se eliminó: ocupaba un cuarto del pie sin decir nada de nadie.
 */
export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t-4 border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="text-sm text-dim">
          <span className="font-bold text-white">{profile.name}</span> · {profile.location} ·{" "}
          {new Date().getFullYear()}
        </p>

        <ul className="flex items-center gap-5">
          {[
            { href: profile.github, label: "GitHub", Icon: Github },
            { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: "Correo", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="block text-dim transition-colors hover:text-cyan"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="self-start border-2 border-border px-3 py-1.5 text-sm font-bold uppercase tracking-[0.15em] text-dim transition-colors hover:border-line hover:text-white md:self-auto"
        >
          Volver arriba
        </button>
      </div>
    </footer>
  )
}
