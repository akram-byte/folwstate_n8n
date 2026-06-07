"use client"

import { motion } from "framer-motion"

const logos = ["Slack", "Notion", "Airtable", "HubSpot", "Stripe", "Google Sheets"]

export function LogoStrip() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="border-y border-surface-2 bg-background px-6 py-12"
    >
      <p className="text-center text-[13px] font-medium uppercase tracking-[0.1em] text-[#3a3a3a]">
        TRUSTED BY TEAMS USING
      </p>
      <div className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-5">
        {logos.map((logo) => (
          <span
            key={logo}
            className="text-[18px] font-semibold text-border-emphasis transition-colors duration-200 hover:text-text-tertiary"
          >
            {logo}
          </span>
        ))}
      </div>
    </motion.section>
  )
}
