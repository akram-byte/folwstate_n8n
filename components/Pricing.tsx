"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$1,500",
    bestFor: "small teams with 1–2 clear manual processes",
    features: [
      "1 workflow, fully built and tested",
      "Up to 3 tool integrations",
      "2-week delivery",
      "30-day support window",
      "Documentation + walkthrough video",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$3,500",
    bestFor: "growing teams ready to automate their full stack",
    features: [
      "Up to 5 workflows",
      "Unlimited integrations",
      "AI agent nodes included",
      "3-week delivery",
      "60-day priority support",
      "Dedicated Slack channel",
    ],
    cta: "Get Started",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "Custom",
    bestFor: "agencies and ops-heavy businesses",
    features: [
      "Unlimited workflows",
      "Custom N8N nodes if needed",
      "Dedicated automation engineer",
      "Monthly sprint retainer",
      "SLA + uptime monitoring",
      "Quarterly architecture review",
    ],
    cta: "Book a Call →",
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <motion.section
      id="pricing"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-7xl px-6 py-[120px] md:px-8"
    >
      <div className="max-w-3xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-accent-blue">
          PRICING
        </p>
        <h2 className="mt-5 font-serif text-[42px] italic leading-[1.08] text-text-primary md:text-[52px]">
          Transparent pricing.
          <br />
          No retainer traps.
        </h2>
        <p className="mt-6 max-w-[620px] text-[17px] leading-[1.65] text-text-secondary">
          One-time project fees with optional ongoing support. You own everything
          we build.
        </p>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.article
            key={plan.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true, margin: "-60px" }}
            className={`relative flex min-h-[560px] flex-col rounded-2xl border p-8 transition duration-200 hover:-translate-y-1 ${
              plan.highlighted
                ? "border-accent-blue bg-[#07111f]"
                : "border-border-subtle bg-surface-1"
            }`}
          >
            {plan.highlighted ? (
              <div className="absolute right-6 top-6 rounded-full border border-accent-dim bg-accent-dim/40 px-3 py-1 text-[12px] font-medium text-accent-blue">
                Most Popular
              </div>
            ) : null}
            <h3 className="text-[22px] font-medium text-text-primary">{plan.name}</h3>
            <p className="mt-5 text-[44px] font-semibold tracking-tight text-text-primary">
              {plan.price}
            </p>
            <p className="mt-5 text-[15px] leading-[1.65] text-text-secondary">
              Best for: {plan.bestFor}
            </p>

            <ul className="mt-8 space-y-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-[15px] text-text-secondary">
                  <Check
                    className="mt-0.5 h-4 w-4 flex-none text-accent-blue"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#"
              className={`mt-auto rounded-xl px-6 py-4 text-center text-[15px] font-medium transition duration-200 ${
                plan.highlighted
                  ? "bg-accent-blue text-[#02060d] hover:bg-[#8fd0ff]"
                  : "border border-border-emphasis text-text-secondary hover:border-text-tertiary hover:text-text-primary"
              }`}
            >
              {plan.cta}
            </a>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
