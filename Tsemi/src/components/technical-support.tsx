"use client"

import Link from "next/link"
import { useId, useState, type ReactNode } from "react"
import { BookOpen, Building2, CircuitBoard, Cloud, Factory, ShieldCheck, Terminal } from "lucide-react"
import { supportTopics } from "@/content/support"

const icons = {
  resources: BookOpen,
  "hardware-rf": CircuitBoard,
  software: Terminal,
  cloud: Cloud,
  certification: ShieldCheck,
  manufacturing: Factory,
  "on-site": Building2,
}

const circuitTraces = [
  "M-12 36H216L260 80H394L442 32H1010",
  "M-12 62H168L208 102H296L326 132H634L676 90H818L876 32H1010",
  "M1010 116H934L888 162H819L783 198H160L108 146H-12",
  "M-12 336H110L156 382H348L390 424H724L777 371H904L960 315H1010",
  "M1010 419H896L844 471H583L543 431H298L263 466H94L54 426H-12",
  "M-12 484H208L236 456H510L552 498H797L829 466H1010",
]

export function TechnicalSupport({ connectors }: { connectors?: Record<string, ReactNode> }) {
  const groupName = useId()
  const [topic, setTopic] = useState<(typeof supportTopics)[number]>(supportTopics[0])
  const Icon = icons[topic.id]
  const resources = topic.id === "resources"
  const destination = resources ? "/developers" : `/contact?topic=${topic.id}`

  return (
    <section id="technical-support" aria-labelledby="technical-support-heading" className="relative isolate border-b border-border bg-background py-12 sm:py-16">
      {!connectors && <svg className="support-circuits" viewBox="0 0 1000 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {circuitTraces.map(trace => (
          <g key={trace}>
            <path className="support-circuit-trace" d={trace} />
            <path className="support-circuit-pulse" d={trace} pathLength={100} />
          </g>
        ))}
      </svg>}
      <div className="shell">
        <h2 data-story-reveal="heading" id="technical-support-heading" className="text-center text-3xl font-semibold tracking-tight sm:text-5xl">
          We Support You as <span className="text-primary">Technical Experts</span>
        </h2>
        <div className="mt-7 grid items-start gap-4 lg:mt-9 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <fieldset data-story-reveal="content" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
            <legend className="sr-only">Support topic</legend>
            {supportTopics.map((option) => {
              const TopicIcon = icons[option.id]
              return (
                <label key={option.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name={groupName}
                    checked={topic.id === option.id}
                    onChange={() => setTopic(option)}
                    className="peer sr-only"
                  />
                  <span className="flex min-h-12 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-semibold hover:bg-muted peer-checked:border-primary peer-checked:bg-secondary peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                    <TopicIcon size={17} className="shrink-0" aria-hidden="true" />
                    {option.label}
                  </span>
                  {connectors?.[option.id]}
                </label>
              )
            })}
          </fieldset>

          <div data-story-reveal="content" className="rounded-md border border-border bg-card p-6 sm:p-8">
            <div aria-live="polite">
              <div
                key={topic.id}
                className="support-topic-content grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(16rem,1fr)]"
              >
                <div>
                  <div className="grid size-12 place-items-center rounded-md bg-accent text-primary">
                    <Icon size={24} strokeWidth={1.65} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{topic.title}</h3>
                  <p className="mt-3 max-w-[55ch] text-muted-foreground">{topic.description}</p>
                  <Link href={destination} className="primary mt-6 inline-flex min-h-11 items-center">
                    {topic.action}
                  </Link>
                </div>

                <div className="rounded-md bg-secondary p-5 sm:p-6">
                  <h4 className="font-semibold text-secondary-foreground">
                    {resources ? "What you’ll find" : "What to include in your inquiry"}
                  </h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary-foreground">
                    {topic.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
