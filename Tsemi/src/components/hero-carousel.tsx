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
    description: "Custom silicon and wireless modules for devices that need both connectivity and local processing.",
    action: "Explore hardware",
    href: "/hardware",
    icon: Cpu,
  },
  {
    label: "Software",
    title: "Embedded software",
    emphasis: "for custom silicon.",
    description: "Discuss the firmware, interfaces and software requirements that shape your device design.",
    action: "Explore software",
    href: "/software",
    icon: Terminal,
  },
  {
    label: "Solutions",
    title: "Connectivity",
    emphasis: "and edge compute.",
    description: "Define what your device needs to process locally and how it needs to connect.",
    action: "Explore solutions",
    href: "/solutions",
    icon: Layers3,
  },
]

const quickLinks = [
  { label: "Custom hardware", href: "/hardware", icon: Cpu },
  { label: "Software", href: "/software", icon: Terminal },
  { label: "Project resources", href: "/developers", icon: BookOpen },
  { label: "Technical inquiries", href: "/#technical-support", icon: Layers3 },
]

export function HeroCarousel() {
  const [active, setActive] = useState(0)
  const reducedMotion = useReducedMotion()

  function step(delta: number) {
    setActive((index) => (index + delta + slides.length) % slides.length)
  }

  return (
    <>
      <section className="hero" aria-label="Featured resources" aria-roledescription="carousel">
        <div className="shell">
          <div id="featured-slide" className="hero-slides" aria-live="polite">
            {slides.map((slide, index) => {
              const isActive = active === index
              const Icon = slide.icon

              return (
                <motion.article
                  key={slide.href}
                  className="hero-inner"
                  data-active={isActive}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${slides.length}`}
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive || reducedMotion ? 0 : 6 }}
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
                  {index === 0 ? <Board /> : (
                    <div className="hero-illustration" aria-hidden="true">
                      <motion.div
                        className="hero-icon"
                        initial={false}
                        animate={{ scale: isActive || reducedMotion ? 1 : 0.94 }}
                        transition={{ duration: reducedMotion ? 0 : 0.26 }}
                      >
                        <Icon size={80} strokeWidth={1.2} />
                      </motion.div>
                    </div>
                  )}
                </motion.article>
              )
            })}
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
                  onClick={() => setActive(index)}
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
