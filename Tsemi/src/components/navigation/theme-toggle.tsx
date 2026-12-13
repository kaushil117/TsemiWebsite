"use client"

import { useLayoutEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

import { themePreference } from "@/lib/site-theme"

export function ThemeToggle() {
  const [light, setLight] = useState(false)

  useLayoutEffect(() => {
    setLight(document.documentElement.dataset.theme === "light")
  }, [])

  function toggle() {
    const nextTheme = light ? "dark" : "light"
    document.documentElement.dataset.theme = nextTheme
    setLight(nextTheme === "light")
    try {
      localStorage.setItem(themePreference, nextTheme)
    } catch {
      // Keep the switch usable for this visit.
    }
  }

  const Icon = light ? Moon : Sun
  const label = light ? "Switch to dark mode" : "Switch to light mode"
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-theme-toggle
      onClick={toggle}
      className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-secondary text-primary hover:bg-accent motion-safe:transition-colors"
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  )
}
