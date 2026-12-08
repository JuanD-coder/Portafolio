"use client"

import { ArrowDown, FileText, Github, Linkedin, Mail, Terminal } from "lucide-react"
import { profile, isPlaceholder, yearsCoding } from "@/lib/content"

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

export function Hero() {
  const socials = [
    { href: profile.github, label: "GitHub", Icon: Github, hover: "hover:bg-cyan" },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin, hover: "hover:bg-mag" },
    { href: `mailto:${profile.email}`, label: "Correo", Icon: Mail, hover: "hover:bg-line" },
  ]

  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center justify-center px-4 pb-16 pt-24 sm:px-6 lg:px-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* El único bloque "fuerte" de la página. Todo lo demás baja el volumen
            para que este sea el que se recuerde. */}
        <div className="grid grid-cols-1 border-4 border-line bg-void md:grid-cols-12">
          {/* Barra de estado del sistema */}
          <div className="col-span-full flex items-center justify-between gap-4 border-b-4 border-line px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white sm:text-sm">
              <Terminal className="h-4 w-4 text-mag" aria-hidden="true" />
              <span>boot: {profile.handle}</span>
            </div>
            <span className="hidden border-2 border-line bg-line px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-[3px_3px_0_var(--mag)] sm:inline-block">
              {profile.availability}
            </span>
          </div>

          {/* Identidad */}
          <div className="col-span-full flex flex-col items-center gap-8 border-b-4 border-line p-6 md:col-span-7 md:flex-row md:items-center md:border-b-0 md:border-r-4 md:p-8">
            <pre
              aria-hidden="true"
              className="shrink-0 select-none overflow-hidden border-2 border-border p-3 text-[0.5rem] leading-[8px] text-dim lg:text-[0.6rem] lg:leading-[10px]"
            >
              {ASCII}
            </pre>

            <div className="w-full text-center md:text-left">
              <h1 className="title-hard font-display text-5xl font-bold uppercase leading-[0.85] text-white sm:text-6xl lg:text-7xl">
                Juan
                <br />
                David
              </h1>
              <p className="mt-3 text-lg text-dim" aria-hidden="true">
                {profile.kana}
              </p>
              <p className="mt-5 inline-block bg-line px-3 py-1.5 text-sm font-bold uppercase tracking-[0.15em] text-black">
                {profile.role}
              </p>
            </div>
          </div>

          {/* Contexto y accesos */}
          <div className="col-span-full flex flex-col md:col-span-5">
            <div className="flex-1 border-b-4 border-line p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-cyan">whoami</h2>
              <p className="mt-4 text-base leading-relaxed text-white">
                Desarrollo apps Android, sistemas web y agentes con IA que resuelven problemas reales del café.
                Desde {profile.location}.
              </p>
              <dl className="mt-6 space-y-2 text-sm">
                {[
                  ["os", "Arch Linux"],
                  ["dev", "Kotlin · Python · TS"],
                  // Antes decía "lrn: React · Python", que contradecía los
                  // sistemas en producción hechos justo con eso.
                  ["exp", `${yearsCoding()} años · web, móvil e IA`],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="flex w-16 shrink-0 items-center gap-2 font-bold uppercase text-mag">
                      <span aria-hidden="true" className="diamond" data-filled />
                      {k}
                    </dt>
                    <dd className="text-dim">{v}</dd>
                  </div>
                ))}
              </dl>

              {/* Las dos acciones que busca un reclutador en los primeros
                  segundos: ver el trabajo y llevarse el CV. */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  data-accent="cyan"
                  className="btn-hard flex items-center gap-2 px-4 py-2.5 text-sm font-bold uppercase tracking-[0.15em] text-white"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" /> Ver proyectos
                </a>
                {!isPlaceholder(profile.resume) && (
                  <a
                    href={profile.resume}
                    download
                    className="btn-hard flex items-center gap-2 px-4 py-2.5 text-sm font-bold uppercase tracking-[0.15em] text-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" /> Descargar CV
                  </a>
                )}
              </div>
            </div>

            <ul className="grid grid-cols-3">
              {socials.map(({ href, label, Icon, hover }, i) => (
                <li key={label} className={i < 2 ? "border-r-4 border-line" : ""}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={isPlaceholder(href) ? `${label} — pendiente de configurar` : label}
                    className={`flex h-20 items-center justify-center text-white transition-transform duration-75 active:translate-y-1 ${hover} hover:text-black`}
                  >
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 flex items-center justify-between bg-line px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-black">
          <span>{profile.location} · {profile.availability}</span>
          <span aria-hidden="true" className="flex items-center gap-2 text-black">
            <span className="diamond" data-filled />
            <span className="diamond" data-filled />
            <span className="diamond" />
          </span>
        </p>
      </div>
    </section>
  )
}
