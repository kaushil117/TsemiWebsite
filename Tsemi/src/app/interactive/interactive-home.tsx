import { ArrowDown, Box } from "lucide-react"

import { BuildSmart } from "@/components/build-smart"
import { TechnicalSupport } from "@/components/technical-support"
import { GetInTouch } from "@/components/get-in-touch"
import { Explorer } from "./explorer"
import styles from "./preview.module.css"

export default function InteractiveHome({ hero }: { hero?: React.ReactNode }) {
  return (
    <main id="main" className={styles.preview}>
      {hero ?? <section className={styles.hero}>
        <div className={`shell ${styles.heroGrid}`}>
          <div>
            <h1>Silicon for the <em>connected edge.</em></h1>
            <p className="intro">Explore custom silicon, wireless modules and the software that brings them together.</p>
            <div className={styles.actions}>
              <a className="primary" href="#explore">Explore capabilities <ArrowDown size={16} /></a>
              <a className="secondary" href="/circuit/index.html"><Box size={17} /> Rotate the 3D module</a>
            </div>
          </div>
          <figure className={styles.studio} aria-label="Concept illustration of a chip package with a metal lid, silicon die and substrate">
            <div className={styles.package} aria-hidden="true">
              <div className={styles.contacts} />
              <div className={styles.substrate} />
              <div className={styles.die} />
              <div className={styles.lid}><strong>TSEMI</strong><span>CHIP PACKAGE</span></div>
            </div>
            <figcaption>Chip package <span>Concept view</span></figcaption>
          </figure>
        </div>
      </section>}
      <Explorer />
      <BuildSmart />
      <TechnicalSupport />
      <GetInTouch />
    </main>
  )
}
