"use client"

import { useEffect, useState } from "react"
import { Cpu, FolderGit2, Mail, Menu, User, X, type LucideIcon } from "lucide-react"
import { navItems } from "@/lib/content"

/** Un ícono por sección: se reconoce la sección antes de leer la etiqueta. */
const NAV_ICONS: Record<(typeof navItems)[number]["id"], LucideIcon> = {
  projects: FolderGit2,
  skills: Cpu,
  about: User,
  contact: Mail,
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>("hero")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Marca la sección visible. Sin esto la nav no daba ninguna señal de dónde
  // estás en una página de scroll único.
  useEffect(() => {
    const ids = ["hero", ...navItems.map((i) => i.id)]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-200 ${
        scrolled ? "border-b-2 border-line bg-void/95 backdrop-blur-sm" : "border-b-2 border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => go("hero")}
          className="font-display text-base font-bold tracking-tight text-white transition-colors hover:text-cyan md:text-lg"
        >
          root@juand<span className="text-mag">:</span>~<span className="text-dim">#</span>
        </button>

        <ul className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => {
            const Icon = NAV_ICONS[item.id]
            return (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className="btn-hard [--btn-drop:3px] flex items-center gap-2 px-4 py-2.5 text-sm font-bold tracking-wide text-dim"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-mobile"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="btn-hard [--btn-drop:3px] p-2 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <ul id="nav-mobile" className="border-t-2 border-line bg-void md:hidden">
          {navItems.map((item) => {
            const Icon = NAV_ICONS[item.id]
            return (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={`flex w-full items-center justify-between border-b-2 border-l-8 border-border px-6 py-4 text-left text-sm font-bold uppercase tracking-wide transition-colors hover:bg-line hover:text-black ${
                  active === item.id ? "border-l-mag bg-line text-black" : "border-l-transparent text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </span>
                <span className="text-xs opacity-60">{item.desc}</span>
              </button>
            </li>
            )
          })}
        </ul>
      )}
    </nav>
  )
}
