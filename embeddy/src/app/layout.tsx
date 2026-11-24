import type { Metadata } from "next"
import "@fontsource-variable/instrument-sans"
import "./globals.css"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/navigation/header"

export const metadata: Metadata = {
  title: {
    default: "Embeddy | Wireless semiconductors and IoT solutions",
    template: "%s | Embeddy",
  },
  description: "Explore wireless chips and modules, embedded software, and IoT solutions from Embeddy.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AnnouncementBar />
        <Header />
        {children}
        <footer className="shell">Embeddy · Wireless semiconductors and IoT solutions</footer>
      </body>
    </html>
  )
}
