import { BuildSmart } from "@/components/build-smart"
import { TechnicalSupport } from "@/components/technical-support"
import { GetInTouch } from "@/components/get-in-touch"
import { supportTopics } from "@/content/support"
import { StorySections } from "../../interactive/story-sections"
import { ChipStage } from "../chip-stage"
import silicon from "../silicon.module.css"
import { artwork, Materials } from "./artwork"
import styles from "./signals.module.css"

// Seven 48px controls with 8px gaps. Fan their tracks into the detail panel.
function Connector({ index }: { index: number }) {
  const y = 24 + index * 56
  const port = 56 + index * 11
  const x = 35 + index * 15
  const shortTracks = ["M5 24H90L122 56H165", "M5 80H46L59 67H165"]
  const track = shortTracks[index] ?? `M5 ${y}H${x - 26}l26 -26V${port + 18}l18 -18H165`

  return (
    <svg className={styles.connector} aria-hidden="true" viewBox="0 0 170 384" fill="none">
      <path d={track} />
      <path d={track} pathLength="100" className={styles.pulse} />
      <circle cx="5" cy={y} r="3" />
      <circle cx="165" cy={port} r="2.7" />
    </svg>
  )
}

const connectors = Object.fromEntries(supportTopics.map(({ id }, i) => [id, <Connector key={id} index={i} />]))

export function SignalsHome() {
  return (
    <StorySections>
      <main id="main" className={`${silicon.silicon} ${styles.preview}`}>
        <ChipStage />
        <Materials />
        <BuildSmart artwork={artwork} />
        <TechnicalSupport connectors={connectors} />
        <GetInTouch />
      </main>
    </StorySections>
  )
}
