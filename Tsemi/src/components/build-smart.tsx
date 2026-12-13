"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { Cloud, Cpu, Layers3, Radio, ShieldCheck, Wrench } from "lucide-react"

import { brandName } from "@/content/brand"

const capabilities = [
  {
    id: "engineering",
    title: "Full-stack engineering",
    description: "Define what the chip, module and embedded software need to do together.",
    icon: Layers3,
    signalPaths: [
      "M36 71 90 96l54-25",
      "M36 51 90 76l54-25",
      "M36 34 90 10l54 24-54 24Z",
    ],
    links: [
      { label: "Explore hardware", href: "/hardware" },
      { label: "Explore software", href: "/software" },
    ],
  },
  {
    id: "wireless",
    title: "Wireless connectivity",
    description: "Specify the wireless interfaces, range and power budget your product needs.",
    icon: Radio,
    signalPaths: [
      "M72 81a28 28 0 0 1 36 0",
      "M49 57a60 60 0 0 1 82 0",
      "M25 33a94 94 0 0 1 130 0",
    ],
    links: [{ label: "Explore connectivity", href: "/solutions" }],
  },
  {
    id: "cloud",
    title: "IoT cloud integration",
    description: "Identify how your device will be provisioned, updated and monitored.",
    icon: Cloud,
    signalPaths: [
      "M75 82h30M64 94h52M76 106h28",
      "M54 53a23 23 0 0 0 0 46M126 53a23 23 0 0 1 0 46",
      "M54 53h7a30 30 0 0 1 58 0h7",
    ],
    links: [{ label: "Discuss cloud integration", href: "/contact?topic=cloud" }],
  },
  {
    id: "security",
    title: "Device security",
    description: "Plan how your device will verify its firmware, protect stored data and receive secure updates.",
    icon: ShieldCheck,
    signalPaths: [
      "M62 60h56a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H62a8 8 0 0 1-8-8V68a8 8 0 0 1 8-8Z",
      "M90 88v6m0-6a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z",
      "M67 60V43a23 23 0 0 1 46 0v17",
    ],
    links: [{ label: "Discuss device security", href: "/contact?topic=software" }],
  },
  {
    id: "edge-ai",
    title: "Edge computing",
    description: "Define which workloads should run on the device and what latency and power limits they must meet.",
    icon: Cpu,
    signalPaths: [
      "M77 47h26v26H77Z",
      "M62 32h56v56H62Z",
      "M73 32v-9L61 11H48M90 32V11m17 21v-9l12-12h13 M73 88v9l-12 12H48m42-21v21m17-21v9l12 12h13 M62 43H45L33 31H17m45 29H13m49 17H45L33 89H17 M118 43h17l12-12h16m-45 29h49m-49 17h17l12 12h16",
    ],
    links: [{ label: "Explore edge solutions", href: "/solutions" }],
  },
  {
    id: "prototyping",
    title: "Prototype planning",
    description: "Bring your target interfaces, workload and prototype milestones to the design discussion.",
    icon: Wrench,
    signalPaths: [
      "m62 86 6-6",
      "M92 55 55 92a7 7 0 0 0 10 10l37-37",
      "M92 55a27 27 0 0 1 30-36l-15 15 5 12 12 5 15-15a27 27 0 0 1-37 29",
    ],
    links: [{ label: "Prepare your inquiry", href: "/developers" }],
  },
]

export function BuildSmart({ artwork }: { artwork?: Record<string, ReactNode> }) {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="build-smart"
      aria-labelledby="build-smart-title"
      className="border-b border-border bg-card py-12 sm:py-16"
    >
      <div className="shell">
        <h2 data-story-reveal="heading" id="build-smart-title" className="text-center text-3xl font-semibold tracking-tight sm:text-5xl">
          Build Smart with <span className="text-primary">{brandName}</span>
        </h2>
        <div className="mt-7 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4">
          {capabilities.map(({ id, title, description, icon: Icon, links, signalPaths }, index) => (
            <motion.article
              data-story-reveal="content"
              key={id}
              className={`capability-card flex flex-col rounded-md border border-border p-5 lg:p-6 ${
                index < 2 ? "bg-secondary lg:col-span-2" : "bg-background"
              }`}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.16 }}
            >
              {artwork?.[id] ?? <svg className={id === "security" ? "capability-signal capability-lock" : "capability-signal"} viewBox="0 0 180 120" fill="none" aria-hidden="true">
                {signalPaths.map(path => <path key={path} d={path} />)}
                {id === "wireless" && <circle cx="90" cy="104" r="5" fill="currentColor" />}
              </svg>}
              <div className="flex size-11 items-center justify-center rounded-md bg-card text-primary">
                <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 max-w-[52ch] text-muted-foreground">{description}</p>
              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4">
                {links.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="inline-flex min-h-11 items-center font-semibold text-primary underline decoration-primary/45 underline-offset-4 hover:text-primary-hover"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
