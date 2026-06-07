"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import {
  Bot,
  Code2,
  Plug,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react"

const services: Array<{
  icon: LucideIcon
  title: string
  body: string
  className: string
}> = [
  {
    icon: Workflow,
    title: "Workflow Architecture",
    body: "We map every manual step in your business and design the complete automation blueprint before writing a single node.",
    className: "md:col-span-2 md:row-span-1",
  },
  {
    icon: Server,
    title: "N8N Deployment",
    body: "Cloud-hosted or self-hosted — we configure production-grade N8N with SSL, backups, and monitoring from day one.",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    icon: Plug,
    title: "API & Webhook Integration",
    body: "Any tool, any API. We build bi-directional syncs that keep your entire stack speaking the same language.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: Bot,
    title: "AI Agent Pipelines",
    body: "LLM-powered nodes that make decisions — not just move data. We build agents that classify, respond, and route autonomously.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: Users,
    title: "CRM Automation",
    body: "Lead scoring, deal-stage triggers, follow-up sequences — all firing automatically while your team stays focused.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: ShieldCheck,
    title: "Error Monitoring",
    body: "Retry logic, dead-letter queues, and Slack alerts built into every workflow. Your automations don't fail silently.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: Code2,
    title: "Custom N8N Nodes",
    body: "When off-the-shelf nodes don't exist, we build them. Full TypeScript, tested, and documented.",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    icon: RefreshCw,
    title: "Monthly Retainer",
    body: "Ongoing automation sprints, priority support, and quarterly architecture reviews. We grow with you.",
    className: "md:col-span-1 md:row-span-1",
  },
]

export function BentoGrid() {
  return (
    <motion.section
      id="services"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-7xl px-6 py-[120px] md:px-8"
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-accent-blue">
        WHAT WE BUILD
      </p>
      <h2 className="mt-5 max-w-3xl font-serif text-[42px] italic leading-[1.08] text-text-primary md:text-[52px]">
        Every workflow,
        <br />
        engineered to run itself.
      </h2>

      <div className="mt-16 grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-3">
        {services.map((service, index) => {
          const Icon = service.icon

          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
              className={`${service.className} rounded-2xl border border-border-subtle bg-surface-1 p-8 transition duration-200 hover:scale-[1.015] hover:border-[#333333]`}
            >
              <Icon className="h-6 w-6 text-accent-blue" aria-hidden="true" />
              <h3 className="mt-7 text-[18px] font-medium text-text-primary">
                {service.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-text-secondary">
                {service.body}
              </p>
            </motion.article>
          )
        })}
      </div>
    </motion.section>
  )
}
