"use client"

import { motion } from "framer-motion"

export function CtaBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="border-t border-border-subtle bg-surface-1 px-6 py-[120px] text-center md:px-8"
    >
      <h2 className="mx-auto max-w-4xl font-serif text-[46px] italic leading-[1.05] text-text-primary md:text-[64px]">
        Your next hire
        <br />
        shouldn&apos;t be human.
      </h2>
      <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-[1.65] text-text-secondary">
        Let&apos;s audit your workflows and show you exactly what can be automated
        — free, no commitment.
      </p>
      <a
        href="#pricing"
        className="mt-10 inline-flex rounded-xl bg-accent-blue px-10 py-5 text-[15px] font-semibold text-[#02060d] transition-colors duration-200 hover:bg-[#8fd0ff]"
      >
        Book Your Free Audit
      </a>
    </motion.section>
  )
}
