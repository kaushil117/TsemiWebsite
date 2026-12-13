import { StorySections } from "./story-sections"
import InteractiveHome from "./interactive-home"
import { ArrowDown } from "lucide-react"
import styles from "./chip-story.module.css"

export const metadata = { title: "Explore TSEMI" }

export default function InteractivePage() {
  return <StorySections><InteractiveHome hero={
    <section className={styles.story} aria-labelledby="chip-headline">
      <div className={styles.stage}>
        <h1 id="chip-headline" className={styles.headline}>India’s first fabless<br /><em>semiconductor company.</em></h1>
        <figure className={styles.product} aria-label="Exploded concept chip showing its metal lid, silicon die, substrate and contacts">
          <div className={styles.assembly}>
            <div className={styles.contacts} />
            <div className={styles.substrate} />
            <div className={styles.die} />
            <div className={styles.lid}><strong>TSEMI</strong><span>CONCEPT PACKAGE</span></div>
          </div>
        </figure>
        <a className={styles.skip} href="#explore"><ArrowDown size={16} aria-hidden="true" /> Explore capabilities</a>
      </div>
    </section>
  } /></StorySections>
}
