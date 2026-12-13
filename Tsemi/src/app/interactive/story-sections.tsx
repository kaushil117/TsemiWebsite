"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function StorySections({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null)


  useEffect(() => {
    const elements = container.current?.querySelectorAll<HTMLElement>("[data-story-reveal]")
    if (!elements || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(entries => {
      let index = 0

      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        const element = entry.target as HTMLElement
        element.style.setProperty("--story-reveal-delay", `${Math.min(index, 4) * 75}ms`)
        element.dataset.reveal = "visible"
        observer.unobserve(element)
        index += 1
      }
    }, { rootMargin: "0px 0px -32px 0px" })

    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue

      element.dataset.reveal = "waiting"
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      elements.forEach(element => {
        delete element.dataset.reveal
        element.style.removeProperty("--story-reveal-delay")
      })
    }
  }, [])

  return <div ref={container} data-chip-story>{children}</div>
}
