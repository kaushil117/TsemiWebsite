"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Megaphone, X } from "lucide-react"

const announcement = {
  id: "hardware-portfolio",
  message: "Explore our wireless chips, modules and development kits.",
  action: "Browse hardware",
  href: "/hardware",
}
const storageKey = `embeddy:announcement:${announcement.id}`

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(storageKey) === "dismissed")
    } catch {
      // The bar still works when browser storage is unavailable.
    }
  }, [])

  function dismiss() {
    setDismissed(true)
    try {
      sessionStorage.setItem(storageKey, "dismissed")
    } catch {
      // The current page can still dismiss the bar.
    }
  }

  if (dismissed) return null

  return (
    <aside aria-label="Announcement" className="border-b border-border bg-secondary text-secondary-foreground">
      <div className="shell grid grid-cols-[minmax(0,1fr)_44px] items-center gap-2 sm:grid-cols-[44px_minmax(0,1fr)_44px]">
        <div className="flex items-start gap-2.5 py-2 text-sm sm:col-start-2 sm:justify-center">
          <Megaphone className="mt-0.5 shrink-0 text-primary" size={16} aria-hidden="true" />
          <p>
            {announcement.message}{" "}
            <Link
              href={announcement.href}
              className="inline-block whitespace-nowrap font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              {announcement.action}
            </Link>
          </p>
        </div>
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={dismiss}
          className="grid size-11 place-items-center rounded-md text-primary hover:bg-card/70"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
