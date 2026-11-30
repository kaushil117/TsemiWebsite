import Link from "next/link"
import { Cpu, Terminal, Layers3, BookOpen, Building2 } from "lucide-react"
import { BuildSmart } from "@/components/build-smart"
import { GetInTouch } from "@/components/get-in-touch"
import { HeroCarousel } from "@/components/hero-carousel"
import { TechnicalSupport } from "@/components/technical-support"
import { sections } from "@/content/navigation"

export const dynamic = "force-dynamic"

const icons = [Cpu, Terminal, Layers3, BookOpen, Building2]

export default function Home() {
  return (
    <main id="main">
      <HeroCarousel />
      <BuildSmart />
      <TechnicalSupport />
      <section className="shell home-sections">
        <h2 className="text-center">Products, solutions and support</h2>
        <div className="cards">
          {sections.map((section, index) => {
            const Icon = icons[index]
            return (
              <Link key={section.slug} href={`/${section.slug}`} className="card">
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </Link>
            )
          })}
        </div>
      </section>
    <GetInTouch />
    </main>
  )
}
