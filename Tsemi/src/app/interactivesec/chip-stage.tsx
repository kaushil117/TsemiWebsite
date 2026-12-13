"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"
import { paintLayer } from "./textures"
import styles from "./silicon.module.css"

const views = [
  {
    name: "Package",
    title: "Silicon for the",
    accent: "connected edge.",
    text: "We design custom chips, wireless modules and embedded software for devices that process data where it’s created.",
  },
  {
    name: "Silicon die",
    title: "Compute at",
    accent: "the source.",
    text: "The silicon die brings processing and memory together. A custom design starts with the work your device needs to do and the power it can use.",
  },
  {
    name: "Substrate",
    title: "A path for",
    accent: "every signal.",
    text: "Fine copper traces carry power and data between the die and the circuit board, connecting the processor to the rest of the device.",
  },
]

export function ChipStage() {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const assembly = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] })

  useMotionValueEvent(scrollYProgress, "change", progress => {
    if (!reduced && stage.current && getComputedStyle(stage.current).position === "sticky") {
      setActive(progress < .29 ? 0 : progress < .7 ? 1 : 2)
    }
  })

  useEffect(() => {
    assembly.current?.querySelectorAll("canvas").forEach(paintLayer)
  }, [])

  function select(index: number) {
    const element = track.current
    if (!element) return
    const travel = element.offsetHeight - window.innerHeight
    if (reduced || travel <= 10 || !stage.current || getComputedStyle(stage.current).position !== "sticky") {
      setActive(index)
      return
    }
    const top = window.scrollY + element.getBoundingClientRect().top
    window.scrollTo({ top: top + travel * [0, .5, .96][index], behavior: "smooth" })
  }

  const view = views[active]
  return (
    <section ref={track} className={styles.track} aria-label="Inside a chip package">
      <div ref={stage} className={styles.stage} data-layer={active}>
        <div className={styles.copy}>
          <div key={active} className={styles.message} aria-live="polite">
            <h1>{view.title}<br /><em>{view.accent}</em></h1>
            <p>{view.text}</p>
          </div>
          <div className={styles.actions}>
            <a href="#build-smart">Our capabilities <ArrowDown size={17} /></a>
            <a href="#get-in-touch">Talk to an engineer <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className={styles.visual} aria-hidden="true"
          onPointerMove={event => {
            if (reduced || event.pointerType !== "mouse") return
            const box = event.currentTarget.getBoundingClientRect()
            const x = (event.clientX - box.left) / box.width - .5
            const y = (event.clientY - box.top) / box.height - .5
            event.currentTarget.style.setProperty("--roll", x * 12 + "deg")
            event.currentTarget.style.setProperty("--pitch", -y * 10 + "deg")
          }}
          onPointerLeave={event => {
            event.currentTarget.style.removeProperty("--roll")
            event.currentTarget.style.removeProperty("--pitch")
          }}
        >
          <div className={styles.assembly} ref={assembly}>
            <canvas data-surface="board" width="1200" height="1200" className={styles.board} />
            <canvas data-surface="die" width="900" height="900" className={styles.die} />
            <div className={styles.lid}>
              <canvas data-surface="metal" width="900" height="900" />
              <strong>TSEMI</strong>
            </div>
          </div>
        </div>
        <div className={styles.selector} role="group" aria-label="Inspect a layer">
          {views.map((item, index) => (
            <button type="button" key={item.name} aria-pressed={active === index} onClick={() => select(index)}>
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
