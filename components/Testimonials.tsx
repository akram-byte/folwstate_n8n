"use client"

import { motion } from "framer-motion"

const testimonials = [
  {
    initials: "SO",
    quote:
      "The AI agent they built for lead routing is scary good. It outperforms what our sales team was doing manually.",
    name: "Sarah Okonkwo",
    role: "Founder, Vaultly",
  },
  {
    initials: "LF",
    quote:
      "Setup was fast, documentation was clean, and the error monitoring means I never wake up to a broken workflow.",
    name: "Luca Ferretti",
    role: "CTO, Buildwise",
  },
  {
    initials: "AT",
    quote:
      "We went from 6 tools with no connection to a fully automated stack in two weeks. Worth every penny.",
    name: "Amina Traoré",
    role: "Ops Lead, Nomad Desk",
  },
]

export function Testimonials() {
  return (
    <motion.section
      id="testimonials"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-7xl px-6 py-[120px] md:px-8"
    >
      <article className="rounded-[20px] border border-border-subtle bg-surface-1 p-8 md:p-16">
        <p className="font-serif text-[96px] italic leading-none text-border-subtle">
          &quot;
        </p>
        <blockquote className="max-w-[780px] font-serif text-[28px] italic leading-[1.22] text-text-primary md:text-[32px]">
          “We went from 40 hours of manual work per week to under 4. The
          workflows they built have paid for themselves three times over.”
        </blockquote>
        <div className="mt-10">
          <p className="text-[16px] font-medium text-text-primary">Karim Benali</p>
          <p className="mt-1 text-[14px] text-text-secondary">
            Head of Operations, ScaleForce
          </p>
        </div>
      </article>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="rounded-2xl border border-border-subtle bg-surface-1 p-8 transition duration-200 hover:scale-[1.015] hover:border-[#333333]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-dim text-[13px] font-semibold text-accent-blue">
              {testimonial.initials}
            </div>
            <blockquote className="mt-7 text-[16px] leading-[1.65] text-text-primary">
              “{testimonial.quote}”
            </blockquote>
            <p className="mt-8 text-[15px] font-medium text-text-primary">
              {testimonial.name}
            </p>
            <p className="mt-1 text-[14px] text-text-secondary">
              {testimonial.role}
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  )
}
