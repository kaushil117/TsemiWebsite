import Link from "next/link"
import { notFound } from "next/navigation"
import { companyName } from "@/content/brand"
import { companyProfile } from "@/content/company"
import { sections } from "@/content/navigation"

export const dynamicParams = false

export function generateStaticParams() {
  return sections.map(({ slug }) => ({ section: slug }))
}

type Props = { params: Promise<{ section: string }> }

export default async function SectionPage({ params }: Props) {
  const { section } = await params
  const entry = sections.find(({ slug }) => slug === section)
  if (!entry) notFound()

  return (
    <main id="main" className="shell index">
      <Link className="section-link" href="/">Back to home</Link>
      <h1>{section === "company" ? companyName : entry.title}</h1>
      <p className="intro">{entry.description}</p>

      {section === "company" && (
        <>
          <section id="about">
            <h2>About TSEMI</h2>
            <p className="max-w-[72ch]">
              TSEMI designs custom silicon, wireless modules and embedded software.
              Founded in {companyProfile.founded}, the company designs in {companyProfile.locations}
              {" "}and serves customers in India and the United States.
            </p>
            <a className="section-link" href={companyProfile.website}>Official company profile</a>
          </section>

          <section id="leadership" className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              { title: "Leadership", people: companyProfile.leadership },
              { title: "Board of directors", people: companyProfile.board },
            ].map(({ title, people }) => (
              <div key={title} className="rounded-md border border-border bg-card p-6">
                <h2>{title}</h2>
                <ul className="space-y-3">
                  {people.map(({ name, role }) => (
                    <li key={name}>
                      <span className="block font-semibold">{name}</span>
                      <span className="text-muted-foreground">{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </>
      )}

      <div className="grid gap-6 py-8">
        {entry.groups.map(({ title, links }) => (
          <section key={title}>
            <h2>{title}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {links.map(({ title: label, description, href }) => (
                <Link key={href} href={href} className="card">
                  <strong>{label}</strong>
                  <p>{description}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
