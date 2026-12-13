import type { Metadata } from "next"
import "./globals.css"
import { initializeTheme } from "@/lib/site-theme"
import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/navigation/header"
import { SiteFooter } from "@/components/site-footer"
import { Analytics } from "@vercel/analytics/next"

import { companyName } from "@/content/brand"

export const metadata: Metadata = {
  title: {
    default: companyName,
    template: `%s | ${companyName}`,
  },
  description: `Explore custom silicon, wireless modules and edge computing from ${companyName}.`,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
        <link rel="stylesheet" href="/fonts/bricolage-grotesque.css" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AnnouncementBar />
        <Header />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  )
}
