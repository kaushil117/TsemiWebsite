import Link from "next/link"
import { BrandLink } from "@/components/brand-link"
import { brandName, companyName } from "@/content/brand"
import { companyProfile } from "@/content/company"

const footerGroups = [
  { title: "Technology", links: [
    { title: "Custom chips and modules", href: "/hardware" },
    { title: "Embedded software", href: "/software" },
    { title: "Edge computing", href: "/solutions" },
  ] },
  {
    title: "Developers",
    links: [
      { title: "Developer resources", href: "/developers" },
      { title: "Technical inquiry guide", href: "/#technical-support" },
    ],
  },
  {
    title: "Company",
    links: [
      { title: `About ${brandName}`, href: "/company#about" },
      { title: "Leadership", href: "/company#leadership" },
      { title: "Official website", href: companyProfile.website },
      { title: "Get in touch", href: "/#get-in-touch" },
    ],
  },
  {
    title: "Resources",
    links: [
      { title: "Technical support", href: "/#technical-support" },
      { title: companyProfile.email, href: `mailto:${companyProfile.email}` },
      { title: "Contact support", href: "/contact" },
      { title: "Search the site", href: "/search" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="shell">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 gap-y-7 py-8 sm:gap-x-8 md:grid-cols-4 md:py-11">
          {footerGroups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">{title}</h2>
              <ul className="mt-3 space-y-0.5 text-muted-foreground">
                {links.map(({ title: label, href }) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex min-h-9 items-center py-1 text-sm underline-offset-4 hover:text-primary! hover:underline!">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border py-4">
          <BrandLink />
          <small className="text-sm text-muted-foreground">© {new Date().getUTCFullYear()} {companyName}. All rights reserved.</small>
        </div>
      </div>
    </footer>
  )
}
