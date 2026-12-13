"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { sections } from "@/content/navigation"
import styles from "./preview.module.css"

export function Explorer() {
  const [selected, setSelected] = useState(sections[0])
  return (
    <section className={`shell ${styles.explorer}`} id="explore" aria-labelledby="explore-title">
      <h2 data-story-reveal="heading" id="explore-title">Explore TSEMI</h2>
      <div className={styles.grid}>
        <div data-story-reveal="content" className={styles.choices} role="group" aria-label="Choose a topic">
          {sections.map(section => (
            <button key={section.slug} type="button" aria-pressed={section === selected}
              aria-controls="topic-details" onClick={() => setSelected(section)}>
              {section.title}<ChevronRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div data-story-reveal="content" id="topic-details" className={styles.panel} aria-live="polite">
          <div key={selected.slug} className={styles.content}>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <div className={styles.resources}>
              {selected.groups.flatMap(group => group.links).map(link => (
                <Link key={link.href} href={link.href}>
                  <strong>{link.title}</strong><span>{link.description}</span><ArrowRight size={18} />
                </Link>
              ))}
            </div>
            <Link href={`/${selected.slug}`} className={styles.overview}>{selected.title} overview <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
