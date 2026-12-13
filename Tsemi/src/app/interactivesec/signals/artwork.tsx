import type { ReactNode } from "react"
import styles from "./signals.module.css"

export function Materials() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <defs>
        <linearGradient id="sig-metal" x2="1" y2=".6">
          <stop stopColor="#dcebf1" /><stop offset=".27" stopColor="#5b7181" />
          <stop offset=".56" stopColor="#263d49" /><stop offset="1" stopColor="#92abb6" />
        </linearGradient>
        <linearGradient id="sig-board" x2=".9" y2="1">
          <stop stopColor="#43726f" /><stop offset=".5" stopColor="#133337" /><stop offset="1" stopColor="#08151c" />
        </linearGradient>
        <linearGradient id="sig-gold">
          <stop stopColor="#b47c55" /><stop offset=".48" stopColor="#ffda98" /><stop offset="1" stopColor="#ad6648" />
        </linearGradient>
        <linearGradient id="sig-face">
          <stop stopColor="#3a515c" /><stop offset=".49" stopColor="#0d2028" />
          <stop offset=".5" stopColor="#41616c" /><stop offset="1" stopColor="#182f3a" />
        </linearGradient>
        <g id="sig-plate" strokeLinejoin="round">
          <path d="M-58 0v8l58 28 58-28V0" fill="url(#sig-face)" stroke="#58727b" />
          <path d="M-58 0 0-28 58 0 0 28Z" fill="url(#sig-board)" stroke="#7ca99f" />
          <path d="M-49 0 0-23 49 0 0 23Z" stroke="#9bd2ba" opacity=".45" />
          <path d="M-52 7 0 32 52 7" stroke="url(#sig-gold)" strokeWidth="4" strokeDasharray="2.8 3.5" />
        </g>
        <g id="sig-die">
          <path d="M-35 0v6L0 23 35 6V0" fill="url(#sig-face)" stroke="#84d2c9" />
          <path d="M-35 0 0-17 35 0 0 17Z" fill="url(#sig-metal)" stroke="#c0dde2" />
          <path d="M-29 0 0-14 29 0 0 14Z" fill="#182a30" stroke="#91b1b8" />
          <path d="M-21 0 0-10 21 0 0 10Z" fill="url(#sig-gold)" stroke="#ffc583" />
          <path d="M-15 0 0-7 15 0 0 7Z" fill="#12383b" stroke="#93ffda" />
        </g>
      </defs>
    </svg>
  )
}

function Figure({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" className={styles.figure} viewBox="-125 -102 250 152" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <g stroke="#679e98" strokeWidth=".8" opacity=".45">
        <path d="M-99 5 -14 45M-86-9 25 44M99 5 14 45M86-9-25 44M-90 28 28-28M90 28-28-28" />
        <path d="M-72 0 0-35 72 0 0 35Z" strokeDasharray="3 4" />
      </g>
      <use href="#sig-plate" />
      <path d="M-56 0 0 27 56 0" className={styles.light} strokeWidth="2" />
      {children}
    </svg>
  )
}

const routes = [
  "M-25-10-67-30H-99", "M-31-5-67-22H-81", "M-32 0-67 17H-106",
  "M-20 5-59 24H-83", "M-10 10-51 30H-67", "M-10-15-47-33V-49",
]

export const artwork = {
  engineering: (
    <Figure>
      <g className={styles.middle}>
        <use href="#sig-plate" y="-19" />
        <path d="M-55-19 0 7 55-19" className={styles.light} strokeWidth="2" />
      </g>
      <g className={styles.top}>
        <use href="#sig-plate" y="-38" />
        <use href="#sig-die" y="-45" />
      </g>
    </Figure>
  ),
  wireless: (
    <Figure>
      <ellipse rx="24" ry="11" stroke="url(#sig-gold)" strokeWidth="2" />
      <ellipse rx="14" ry="6" className={styles.light} />
      <circle cy="-9" r="8" fill="currentColor" className={styles.light} />
      {["M-22-31Q0-48 22-31", "M-40-48Q0-80 40-48", "M-59-65Q0-114 59-65"].map(d => (
        <g key={d} className={styles.wave}>
          <path d={d} stroke="url(#sig-metal)" strokeWidth="11" transform="translate(0 3)" />
          <path d={d} stroke="currentColor" strokeWidth="8" />
        </g>
      ))}
    </Figure>
  ),
  cloud: (
    <Figure>
      <use href="#sig-die" y="-7" />
      <path d="M-32-34a18 18 0 1 1 1-36 29 29 0 0 1 56-1 19 19 0 1 1 7 37Z"
        fill="url(#sig-board)" stroke="url(#sig-metal)" strokeWidth="6" />
      <path d="M-32-36a18 18 0 1 1 1-36 29 29 0 0 1 56-1 19 19 0 1 1 7 37Z" className={styles.light} strokeWidth="2" />
      <path d="M-10-15V-52M0-8V-69M10-15V-52" stroke="#709b99" strokeWidth="1.5" />
      <path d="M-10-15V-52M0-8V-69M10-15V-52" className={styles.packet} strokeWidth="4" />
    </Figure>
  ),
  security: (
    <Figure>
      <g className={styles.shackle} strokeWidth="10">
        <path d="M-19-38V-60a19 19 0 0 1 38 0v17" stroke="url(#sig-metal)" />
        <path d="M-20-38V-60a19 19 0 0 1 38 0v17" stroke="#dfedf6" strokeWidth="1.5" />
      </g>
      <rect x="-28" y="-46" width="64" height="47" rx="7" fill="url(#sig-metal)" />
      <rect x="-34" y="-46" width="62" height="47" rx="7" fill="url(#sig-board)" stroke="url(#sig-gold)" strokeWidth="2" />
      <path d="M-3-23v10" className={styles.light} strokeWidth="6" />
      <circle cx="-3" cy="-27" r="6" fill="currentColor" className={styles.light} />
    </Figure>
  ),
  "edge-ai": (
    <Figure>
      {[1, -1].map(side => (
        <g key={side} transform={`scale(${side} 1)`} strokeWidth="1.8">
          {routes.map(d => <path key={d} d={d} stroke="url(#sig-gold)" />)}
          {routes.map(d => <path key={d} d={d} pathLength="100" className={styles.route} />)}
          <path d="M-99-30h.1M-81-22h.1M-106 17h.1M-83 24h.1M-67 30h.1M-47-49h.1" className={styles.light} strokeWidth="6" />
        </g>
      ))}
      <use href="#sig-die" y="-8" />
    </Figure>
  ),
  prototyping: (
    <Figure>
      <g stroke="url(#sig-gold)" strokeDasharray="3 4">
        <path d="M-35 0V-56L0-73 35-56V0M0 17V-39M-35-56 0-39 35-56" />
        <path d="M-66-42 0-74 66-42M-78-48l25 12M78-48 53-36" />
      </g>
      <path d="M-35 0 0-17 35 0 0 17Z" className={styles.light} strokeWidth="2" />
      <use href="#sig-die" y="-56" className={styles.part} />
    </Figure>
  ),
}
