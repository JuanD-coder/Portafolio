"use client"

import type { CSSProperties } from "react"
import { Mail, Linkedin, Github, FileText } from "lucide-react"
import { SectionHeader } from "./section-header"
import { useReveal } from "@/hooks/use-reveal"
import { isPlaceholder, profile } from "@/lib/content"

/** Retrato en braille que antes ocupaba el hero. Ahí competía con el nombre
 *  y la propuesta; aquí cierra la página como una firma. */
const ASCII = `⢸⣇⢹⣿⣿⣿⣿⣿⣿⣿⢿⡟⣿⣻⢿⣿⡷⢉⣾⣿⣮⡙⣿⣿⣿⡿⣿⣷⡈
⠸⣿⡆⢻⣿⣿⡿⣏⢻⣟⡾⣽⣳⣯⣿⣥⠰⣇⣿⣿⣿⠟⣬⢳⣿⣷⢹⣿⣧
⡇⣿⣿⣆⢻⣿⡽⣻⣆⠹⣿⣽⣿⣽⣷⣿⢆⣿⠜⠛⠋⠈⠛⠃⠙⣺⠼⣷⢿
⣷⢨⣭⣭⣥⡡⣶⣟⣾⣰⡹⣿⣿⣿⣿⣿⢾⠁⣠⣶⠾⠿⢷⣶⣄⠈⢫⣟⣿
⢿⡆⣿⣿⣿⣷⡝⣿⣿⣧⣗⣿⡿⣟⣿⣾⡇⣸⡟⣡⡐⡲⢦⡌⢻⣷⡀⢸⣿
⣿⣿⡜⠘⠛⠛⠛⠋⢽⣷⣿⣯⣿⣿⣿⣿⣷⣿⡇⣿⠷⣻⣦⡭⢂⢿⣇⠈⣿
⣿⠊⠀⣠⣤⡶⠶⣤⣤⣹⣿⣿⣿⣿⣿⣿⣿⣿⣿⡀⡜⣩⢿⣶⡟⣸⣿⣆⡉
⠇⠀⣼⣿⢁⠰⠰⣤⢍⢻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⡜⠯⢿⠻⢃⣟⢬⣭⣶
⠄⢸⣿⡧⣿⣷⢻⣤⡯⢆⢹⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣶⣿⣿⣏⣚⣳⣵
⠀⢸⣿⣿⡈⠤⠿⣻⣧⣿⠆⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
⣦⠠⣻⣿⣷⣌⠹⣯⢿⡟⢣⣿⣿⣿⣿⣿⣿⣿⢛⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿
⣿⣧⡙⣿⣿⡿⢷⢶⣶⣾⣿⣿⣿⣿⣿⣿⣿⣯⢸⣳⡜⢿⣿⣿⣿⣿⣿⣿⠇
⣿⡛⣿⢦⡹⣓⣯⣭⡝⣿⣿⣿⣿⣿⣿⣿⣿⣿⡔⢧⣛⣸⣿⣿⣿⣿⡿⠃⣠
⣾⡽⡆⢿⠼⡻⠞⣣⣼⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣶⣿⣿⣿⣿⠿⠋⠀⣈⠁
⣿⣽⣷⠀⠓⠷⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠟⠋⣡⠴⢮⡽⡹⢧`

export function Contact() {
  const ref = useReveal<HTMLElement>()

  const nodes = [
    {
      label: "GitHub",
      value: profile.github.replace("https://", ""),
      href: profile.github,
      Icon: Github,
      fill: "var(--cyan)",
    },
    {
      label: "LinkedIn",
      value: profile.linkedin.replace("https://", ""),
      href: profile.linkedin,
      Icon: Linkedin,
      fill: "var(--mag)",
    },
    {
      label: "Correo",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
      fill: "var(--cyan)",
    },
    {
      label: "CV",
      value: "Descargar PDF",
      href: profile.resume,
      Icon: FileText,
      fill: "var(--line)",
    },
    // Un enlace que dice "Pendiente" se lee como sitio sin terminar: lo que
    // no existe todavía no se muestra.
  ].filter(({ href }) => !isPlaceholder(href))

  return (
    <section
      id="contact"
      ref={ref}
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <SectionHeader command="ping ./contact" title="Contacto" accent="cyan" />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <h3 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
            ¿Empezamos algo?
          </h3>
          <p className="reading mt-5 max-w-md text-base text-dim">
            {profile.availability}: desarrollo web, Android y sistemas con IA.
            Escríbeme y te respondo con lo que necesito saber para darte una estimación.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="btn-hard mt-8 inline-flex items-center gap-3 bg-void px-6 py-4 text-base font-bold uppercase tracking-[0.15em] text-white"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Escribir un correo
          </a>
          <p className="caret mt-3 text-sm text-dim">{profile.email}</p>
        </div>

        {/* Cada red es una tarjeta con borde duro: icono, nombre y destino.
            El relleno sube al pasar por encima y un rombo aparece girando en
            la esquina — es la estrella de Mario de kimu, que solo existe
            mientras interactúas. */}
        <ul
          className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
          data-reveal
          style={{ "--reveal-delay": "100ms" } as CSSProperties}
        >
          {nodes.map(({ label, value, href, Icon, fill }) => {
            const pending = isPlaceholder(href)
            const body = (
              <>
                <Icon className="h-8 w-8 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold uppercase leading-none">
                    {label}
                  </span>
                  <span className="mt-1 block truncate text-sm">
                    {pending ? "Pendiente" : value}
                  </span>
                </span>
              </>
            )

            if (pending) {
              return (
                <li key={label} className="sm:col-start-1">
                  <span className="flex h-full items-center gap-4 border-2 border-dashed border-border p-4 text-dim">
                    {body}
                  </span>
                </li>
              )
            }

            return (
              <li key={label} className="sm:col-start-1">
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="fill-up sprite-host flex h-full items-center gap-4 border-2 border-line p-4 text-white hover:text-black"
                  style={{ "--fill-color": fill } as CSSProperties}
                >
                  {body}
                  <span aria-hidden="true" className="sprite" />
                </a>
              </li>
            )
          })}
          {/* La firma ocupa la columna derecha, a lo alto de las tres redes:
              sin huecos y sin estirar ninguna tarjeta. */}
          <li aria-hidden="true" className="sm:col-start-2 sm:row-span-3 sm:row-start-1">
            <figure className="window h-full">
              <figcaption>
                <span>firma.txt</span>
                <span className="flex items-center gap-1.5 text-sm leading-none">
                  <span>—</span>
                  <span>▢</span>
                  <span>✕</span>
                </span>
              </figcaption>
              <pre className="window-body grid flex-1 select-none place-items-center bg-void p-3 text-[0.8rem] leading-[13px] text-dim">
                {ASCII}
              </pre>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  )
}
