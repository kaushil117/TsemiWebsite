"use client"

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
    links: [{ label: "Explore connectivity", href: "/solutions" }],
  },
  {
    id: "cloud",
    title: "IoT cloud integration",
    description: "Identify how your device will be provisioned, updated and monitored.",
    icon: Cloud,
    links: [{ label: "Discuss cloud integration", href: "/contact?topic=cloud" }],
  },
  {
    id: "security",
    title: "Device security",
    description: "Plan how your device will verify its firmware, protect stored data and receive secure updates.",
    icon: ShieldCheck,
    links: [{ label: "Discuss device security", href: "/contact?topic=software" }],
  },
  {
    id: "edge-ai",
    title: "Edge computing",
    description: "Define which workloads should run on the device and what latency and power limits they must meet.",
    icon: Cpu,
    links: [{ label: "Explore edge solutions", href: "/solutions" }],
  },
  {
    id: "prototyping",
    title: "Prototype planning",
    description: "Bring your target interfaces, workload and prototype milestones to the design discussion.",
    icon: Wrench,
    links: [{ label: "Prepare your inquiry", href: "/developers" }],
  },
]

export function BuildSmart() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="build-smart"
      aria-labelledby="build-smart-title"
      className="border-b border-border bg-card py-12 sm:py-16"
    >
      <div className="shell">
        <h2 id="build-smart-title" className="text-center text-3xl font-semibold tracking-tight sm:text-5xl">
          Build Smart with <span className="text-primary">{brandName}</span>
        </h2>
        <div className="mt-7 grid auto-rows-fr gap-3 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4">
          {capabilities.map(({ id, title, description, icon: Icon, links }, index) => (
            <motion.article
              key={id}
              className={`flex flex-col rounded-md border border-border p-5 lg:p-6 ${
                index < 2 ? "bg-secondary lg:col-span-2" : "bg-background"
              }`}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.16 }}
            >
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
