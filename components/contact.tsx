"use client"

import type { CSSProperties } from "react"
import { Mail, Linkedin, Github, FileText } from "lucide-react"
import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { isPlaceholder, profile } from "@/lib/content"

export function Contact() {
  const ref = useReveal<HTMLElement>()

  const nodes = [
    { label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, Icon: Github },
    { label: "LinkedIn", value: profile.linkedin.replace("https://", ""), href: profile.linkedin, Icon: Linkedin },
    { label: "Correo", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "CV", value: "Descargar PDF", href: profile.resume, Icon: FileText },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader command="ping ./contact" title="Contacto" accent="cyan" />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6" data-reveal>
          <h3 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
            ¿Empezamos algo?
          </h3>
          <p className="mt-5 max-w-md text-base leading-relaxed text-dim">
            Estoy disponible para trabajo de desarrollo Android y backend con Spring Boot.
            Escríbeme y te respondo con lo que necesito saber para darte una estimación.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="btn-hard mt-8 inline-flex items-center gap-3 bg-void px-6 py-4 text-base font-bold uppercase tracking-[0.15em] text-white"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Escribir un correo
          </a>
          <p className="mt-3 text-sm text-dim caret">{profile.email}</p>
        </div>

        <ul
          className="lg:col-span-6"
          data-reveal
          style={{ "--reveal-delay": "100ms" } as CSSProperties}
        >
          {nodes.map(({ label, value, href, Icon }) => {
            const pending = isPlaceholder(href)
            const content = (
              <>
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block text-sm font-bold uppercase tracking-[0.15em]">{label}</span>
                  <span className="block text-base">{pending ? "Pendiente" : value}</span>
                </span>
                {!pending && (
                  <span aria-hidden="true" className="text-lg opacity-0 transition-opacity group-hover:opacity-100">
                    →
                  </span>
                )}
              </>
            )

            return (
              <li key={label} className="border-b border-border first:border-t">
                {pending ? (
                  <span className="flex items-center gap-4 px-1 py-5 text-dim">{content}</span>
                ) : (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="fill-up group flex items-center gap-4 px-3 py-5 text-white hover:text-black"
                    style={{ "--fill-color": "var(--cyan)" } as CSSProperties}
                  >
                    {content}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
