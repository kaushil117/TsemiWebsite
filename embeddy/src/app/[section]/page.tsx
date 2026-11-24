import {sections} from "@/content/navigation"
import {notFound} from "next/navigation"
import Link from "next/link"

export const dynamicParams = false
export function generateStaticParams() {
  return sections.map(s => ({section: s.slug}))
}

type Props = {
  params: Promise<{section: string}>
}

async function loadSection(section: string) {
  const entry = sections.find(s => s.slug === section)
  if (!entry) return null
  // Get first group as default content
  const defaultGroup = entry.groups[0] || null

  return {
    entry,
    ...defaultGroup,
    title: `Explore ${section}`,
    description: entry.description.replace(/Explore[^.]*\.?/, '')
  }
}

export default async function SectionPage({params}: Props) {
  const {section} = await params
  const data = await loadSection(section)

  if (!data) return notFound()

  // Determine display title
  const displayTitle = section === "company" ? "Embeddy" : section.charAt(0).toUpperCase() + section.slice(1)

  return (
    <main id="main" className="shell index">
      <Link className="section-link" href="/">Back to home</Link>

      <h1>{displayTitle}</h1>
      <p className="intro">{data.description || "Discover our range of products and resources."}</p>

      {/* About section for company */}
      {section === "company" && (
        <section id="about">
          <h2>About Embeddy</h2>
          <p>Embeddy develops wireless semiconductors, embedded software and IoT solutions for connected products. Our portfolio spans chips, modules and development boards, with SDKs and developer resources to help engineering teams move from prototype to production.</p>
        </section>
      )}

      {/* Resource groups */}
      {data.entry && data.entry.groups.map(group => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {group.links.length > 0 ? (
            // Display as cards for Hardware/Software
            <div className="shell">
              <div className="cards home-sections">
                {group.links.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="card"
                    aria-label={link.title}
                  >
                    <span aria-hidden="true" />
                    <h3>{link.title}</h3>
                    <p>{link.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            // Display as list for Connectors/Tools/etc.
            <ul className="shell">
              {group.links.map(link => (
                <li key={link.href}>
                  <Link href={link.href}>{link.title}</Link>
                  <span>{link.description}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </main>
  )
}
