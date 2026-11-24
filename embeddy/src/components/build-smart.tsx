"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { Cloud, Cpu, Layers3, Radio, ShieldCheck, Wrench } from "lucide-react"

const capabilities = [
  {
    id: "engineering",
    title: "Full-stack engineering",
    description: "Choose a chip, prototype on a development board and build your firmware with SDKs and reusable components.",
    icon: Layers3,
    links: [
      { label: "Explore hardware", href: "/hardware" },
      { label: "Explore software", href: "/software" },
    ],
  },
  {
    id: "wireless",
    title: "Wireless connectivity",
    description: "Explore Wi-Fi and Bluetooth for direct connectivity, and Matter and mesh networking for connected devices.",
    icon: Radio,
    links: [{ label: "Explore connectivity", href: "/solutions" }],
  },
  {
    id: "cloud",
    title: "IoT cloud integration",
    description: "Connect devices to cloud services for provisioning, monitoring and remote diagnostics.",
    icon: Cloud,
    links: [{ label: "Explore cloud tools", href: "https://rainmaker.espressif.com/" }],
  },
  {
    id: "security",
    title: "Device security",
    description: "Plan how your device will verify its firmware, protect stored data and receive secure updates.",
    icon: ShieldCheck,
    links: [{ label: "Read security guidance", href: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/security/index.html" }],
  },
  {
    id: "edge-ai",
    title: "On-device AI",
    description: "Process speech and vision on the device for applications that need to respond locally.",
    icon: Cpu,
    links: [{ label: "Explore edge AI", href: "/solutions" }],
  },
  {
    id: "prototyping",
    title: "Rapid prototyping",
    description: "Set up your toolchain, try working examples and get your first application running on a board.",
    icon: Wrench,
    links: [{ label: "Start developing", href: "/developers" }],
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
        <h2 id="build-smart-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Build Smart with <span className="text-primary">Embeddy</span>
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
