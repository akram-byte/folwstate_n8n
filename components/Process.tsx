"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { FileText, Rocket, Search, Wrench } from "lucide-react"

const steps: Array<{
  number: string
  icon: LucideIcon
  title: string
  description: string
}> = [
  {
    number: "01",
    icon: Search,
    title: "Discovery Audit",
    description:
      "We spend 2 days mapping your current stack, identifying every manual task and integration gap.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Blueprint",
    description:
      "You receive a complete automation architecture doc — every workflow, trigger, and action mapped out.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Build",
    description:
      "We build and test all workflows in a staging environment. You review before anything goes live.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deploy & Hand Off",
    description:
      "Live deployment, full documentation, and a recorded walkthrough so your team owns what we built.",
  },
]

export function Process() {
  return (
    <motion.section
      id="process"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-7xl px-6 py-[120px] md:px-8"
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-accent-blue">
        HOW IT WORKS
      </p>
      <h2 className="mt-5 max-w-3xl font-serif text-[42px] italic leading-[1.08] text-text-primary md:text-[52px]">
        From chaos to automated
        <br />
        in 3 weeks.
      </h2>

      <div className="relative mt-16 grid gap-8 md:grid-cols-4">
        <div className="absolute left-0 right-0 top-[42px] hidden border-t border-dashed border-border-subtle md:block" />
        {steps.map((step) => {
          const Icon = step.icon

          return (
            <article key={step.number} className="relative bg-background pr-4">
              <p className="font-serif text-[80px] italic leading-none text-border-subtle">
                {step.number}
              </p>
              <div className="mt-6 flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-background">
                <Icon className="h-5 w-5 text-accent-blue" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-[18px] font-medium text-text-primary">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[260px] text-[14px] leading-[1.7] text-text-secondary">
                {step.description}
              </p>
            </article>
          )
        })}
      </div>
    </motion.section>
  )
}
