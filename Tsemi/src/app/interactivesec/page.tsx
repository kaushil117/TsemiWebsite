import { BuildSmart } from "@/components/build-smart"
import { TechnicalSupport } from "@/components/technical-support"
import { GetInTouch } from "@/components/get-in-touch"
import { StorySections } from "../interactive/story-sections"
import { ChipStage } from "./chip-stage"
import styles from "./silicon.module.css"

export const metadata = { title: "Custom silicon for the connected edge" }

export default function SiliconPage() {
  return (
    <StorySections>
      <main className={styles.silicon} id="main">
        <ChipStage />
        <BuildSmart />
        <TechnicalSupport />
        <GetInTouch />
      </main>
    </StorySections>
  )
}
