"use client"

import { motion } from "framer-motion"

const useCases = [
  {
    industry: "Sales",
    title: "Auto-qualify every lead",
    body: "Enrich contacts from LinkedIn, score by ICP fit, and trigger personalized sequences — before your SDR logs in.",
  },
  {
    industry: "Agencies",
    title: "Client onboarding on autopilot",
    body: "New client signed → contract sent, portal created, Slack channel opened, kick-off booked. Zero manual steps.",
  },
  {
    industry: "Operations",
    title: "One source of truth",
    body: "Keep 10+ tools in sync. Data entered once, reflected everywhere. No spreadsheet reconciliation, ever.",
  },
  {
    industry: "SaaS Products",
    title: "User lifecycle automation",
    body: "Trial started → onboarding email series triggered. Churned → re-engagement sequence. All without engineering time.",
  },
  {
    industry: "E-commerce",
    title: "Order ops without the ops",
    body: "New order → inventory check → fulfillment trigger → tracking email. Returns routed and logged automatically.",
  },
  {
    industry: "Finance",
    title: "Close your books faster",
    body: "Expense submissions trigger approval chains, push to accounting, and log receipts — fully automated reconciliation.",
  },
]

export function UseCases() {
  return (
    <motion.section
      id="use-cases"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-7xl px-6 py-[120px] md:px-8"
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-accent-blue">
        USE CASES
      </p>
      <h2 className="mt-5 max-w-3xl font-serif text-[42px] italic leading-[1.08] text-text-primary md:text-[52px]">
        Built for every
        <br />
        bottleneck.
      </h2>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {useCases.map((useCase) => (
          <article
            key={useCase.title}
            className="rounded-2xl border border-border-subtle bg-surface-1 p-8 transition duration-200 hover:scale-[1.015] hover:border-[#333333]"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3a3a3a]">
              {useCase.industry}
            </p>
            <h3 className="mt-7 text-[22px] font-medium leading-[1.2] text-text-primary">
              {useCase.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.65] text-text-secondary">
              {useCase.body}
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  )
}
