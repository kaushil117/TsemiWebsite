"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { BookOpen, ChevronLeft, ChevronRight, Cpu, Layers3, Terminal } from "lucide-react"
import { Board } from "@/components/board"

const slides = [
  {
    label: "Hardware",
    title: "Wireless silicon",
    emphasis: "for IoT.",
    description: "Explore wireless chips, modules and development boards for building connected products.",
    action: "Explore hardware",
    href: "/hardware",
    icon: Cpu,
  },
  {
    label: "Software",
    title: "Go from code",
    emphasis: "to firmware.",
    description: "Find SDKs, reusable components and cloud tools for developing and operating embedded devices.",
    action: "Explore software",
    href: "/software",
    icon: Terminal,
  },
  {
    label: "Solutions",
    title: "Put connectivity",
    emphasis: "to work.",
    description: "Explore embedded implementations for smart homes, mesh networks and on-device processing.",
    action: "Explore solutions",
    href: "/solutions",
    icon: Layers3,
  },
]

const quickLinks = [
  { label: "Hardware catalog", href: "/hardware", icon: Cpu },
  { label: "SDKs and tools", href: "/software", icon: Terminal },
  { label: "Developer resources", href: "/developers", icon: BookOpen },
  { label: "ESP technical docs", href: "https://docs.espressif.com/", icon: Layers3 },
]

export function HeroCarousel() {
  const [selection, setSelection] = useState<number | null>(null)
  const reducedMotion = useReducedMotion()
  const active = selection ?? 0
  const slide = slides[active]
  const Icon = slide.icon

  function step(delta: number) {
    setSelection((index) => ((index ?? 0) + delta + slides.length) % slides.length)
  }

  return (
    <>
      <section className="hero" aria-label="Featured resources" aria-roledescription="carousel">
        <div className="shell">
          <div id="featured-slide" aria-live="polite">
            <motion.article
              key={slide.href}
              className="hero-inner"
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${slides.length}`}
              initial={selection === null || reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
            >
              <div>
                <p className="eyebrow"><span className="rule" />{slide.label}</p>
                <h1>{slide.title}<br /><em>{slide.emphasis}</em></h1>
                <p className="intro">{slide.description}</p>
                <div className="actions">
                  <Link className="primary" href={slide.href}>{slide.action}</Link>
                </div>
              </div>
              {active === 0 ? <Board /> : (
                <div className="hero-illustration" aria-hidden="true">
                  <motion.div
                    className="hero-icon"
                    initial={reducedMotion ? false : { scale: 0.94 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.26 }}
                  >
                    <Icon size={80} strokeWidth={1.2} />
                  </motion.div>
                </div>
              )}
            </motion.article>
          </div>

          <div
            className="hero-controls"
            role="group"
            aria-label="Slide controls"
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
              event.preventDefault()
              step(event.key === "ArrowLeft" ? -1 : 1)
            }}
          >
            <button type="button" className="hero-step" aria-label="Previous slide" aria-controls="featured-slide" onClick={() => step(-1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="hero-pages">
              {slides.map(({ label }, index) => (
                <button
                  key={label}
                  type="button"
                  className="hero-page"
                  aria-label={`Show slide ${index + 1}: ${label}`}
                  aria-current={active === index ? "true" : undefined}
                  aria-controls="featured-slide"
                  onClick={() => setSelection(index)}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
            <button type="button" className="hero-step" aria-label="Next slide" aria-controls="featured-slide" onClick={() => step(1)}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <nav className="hero-quick-links" aria-label="Quick links">
        <ul className="shell">
          {quickLinks.map(({ href, label, icon: QuickLinkIcon }) => (
            <li key={href}>
              <Link href={href}>
                <QuickLinkIcon size={20} strokeWidth={1.65} aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
