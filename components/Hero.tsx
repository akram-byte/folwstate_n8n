"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  GitBranch,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react"

const words = ["Automate", "the work.", "Keep the edge."]

function SlackMark() {
  return (
    <svg viewBox="0 0 32 32" aria-label="Slack" className="h-7 w-7 fill-current">
      <rect x="13" y="2" width="6" height="13" rx="3" />
      <rect x="17" y="13" width="13" height="6" rx="3" />
      <rect x="13" y="17" width="6" height="13" rx="3" />
      <rect x="2" y="13" width="13" height="6" rx="3" />
      <rect x="4" y="4" width="7" height="7" rx="3.5" />
      <rect x="21" y="4" width="7" height="7" rx="3.5" />
      <rect x="21" y="21" width="7" height="7" rx="3.5" />
      <rect x="4" y="21" width="7" height="7" rx="3.5" />
    </svg>
  )
}

function HubSpotMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-label="HubSpot"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="2.3"
    >
      <path d="M8 7l13 10M21 8v9M11 24l10-7" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="22" cy="6" r="3" />
      <circle cx="23" cy="18" r="5" />
      <circle cx="8" cy="25" r="3" />
    </svg>
  )
}

function AirtableMark() {
  return (
    <svg viewBox="0 0 34 30" aria-label="Airtable" className="h-7 w-8 fill-current">
      <path d="M2 9.4L15.5 3a3.7 3.7 0 0 1 3 0L32 9.4 17 16.2 2 9.4Z" />
      <path d="M2.5 12.2 15.3 18v10L3.7 22.8a2 2 0 0 1-1.2-1.9v-8.7Z" opacity=".65" />
      <path d="m31.5 12.2-12.8 5.8v10l11.6-5.2a2 2 0 0 0 1.2-1.9v-8.7Z" opacity=".82" />
    </svg>
  )
}

function NotionMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-label="Notion"
      className="h-7 w-7 fill-none stroke-current"
      strokeWidth="2"
    >
      <path d="M5 5.5 23 3l4 3v21L8 29l-3-3V5.5Z" />
      <path d="m5 5.5 4 3L27 6M9 8.5V29" />
      <path d="M13 23V11l3-.2 7 10V10" />
    </svg>
  )
}

function DriveMark() {
  return (
    <svg viewBox="0 0 34 30" aria-label="Google Drive" className="h-7 w-8 fill-current">
      <path d="m12 2 6.4.1L32 25h-7.5L12 2Z" opacity=".9" />
      <path d="M12 2 2 20.5 5.7 27 18.4 5.1 12 2Z" opacity=".6" />
      <path d="M5.7 27 9.4 20.5H32L28.3 27H5.7Z" opacity=".78" />
    </svg>
  )
}

const featureItems = [
  { icon: ShieldCheck, title: "Enterprise-grade", detail: "Secure & reliable" },
  { icon: Rocket, title: "Rapid deployment", detail: "Ship in days, not months" },
  { icon: BarChart3, title: "Measurable impact", detail: "Automate. Save. Scale." },
]

export function Hero() {
  return (
    <section className="relative min-h-[680px] overflow-hidden bg-black lg:min-h-[720px]">
      <Image
        src="/ig_09a701227bb6a34d016a2453e129608191b199d45383c8b8e5.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.5)_35%,rgba(0,0,0,0.06)_72%),linear-gradient(180deg,rgba(0,0,0,0.08),transparent_55%,rgba(0,0,0,0.42))]" />

      <div className="relative z-10 mx-auto min-h-[680px] max-w-[1440px] px-[clamp(24px,4.4vw,64px)] pt-[190px] sm:pt-[178px] lg:min-h-[720px] lg:pt-[150px]">
        <div className="max-w-[610px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-white/[0.16] bg-black/20 px-3.5 text-[10px] font-medium uppercase tracking-[0.17em] text-white/75 backdrop-blur-xl sm:h-9 sm:px-4 sm:text-[11px]"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            AI Workflow Studio
          </motion.div>

          <h1 className="mt-5 text-[clamp(42px,4.7vw,72px)] font-semibold leading-[0.96] tracking-[-0.055em] text-[#f2f2f2]">
            {words.map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.1 + index * 0.07 }}
                className="block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-5 max-w-[500px] text-[clamp(14px,1.05vw,17px)] leading-[1.6] tracking-[-0.015em] text-white/58"
          >
            We design and deploy intelligent n8n workflows that eliminate manual
            processes, connect your entire stack, and scale without friction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#pricing"
              className="inline-flex min-h-[46px] min-w-[190px] items-center justify-center gap-6 rounded-xl bg-[#f1f1f1] px-5 text-[13px] font-medium text-black transition hover:bg-white sm:min-h-[50px]"
            >
              Book a Free Audit
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#process"
              className="inline-flex min-h-[46px] min-w-[200px] items-center justify-center gap-6 rounded-xl border border-white/[0.22] bg-black/20 px-5 text-[13px] font-medium text-white/90 backdrop-blur-xl transition hover:bg-white/[0.06] sm:min-h-[50px]"
            >
              See How It Works
              <ArrowRight className="h-4 w-4 text-white/60" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 pb-8 lg:absolute lg:bottom-[4.5%] lg:left-[4.4%] lg:mt-0 lg:pb-0">
          {featureItems.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex min-w-[155px] items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-black/20 text-white/70 shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <strong className="block text-[12px] font-medium text-white/70">{title}</strong>
                <span className="block text-[11px] text-white/42">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <svg
          viewBox="0 0 1672 941"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M1548 250 C1546 340 1552 407 1536 438 C1520 474 1465 490 1408 504 C1340 521 1298 520 1295 576"
            fill="none"
            stroke="rgba(255,255,255,.72)"
            strokeWidth="1.2"
            strokeDasharray="2 4"
          />
          <circle cx="1548" cy="250" r="5" fill="white" />
          <circle cx="1536" cy="419" r="4" fill="white" />
          <circle cx="1408" cy="504" r="3.5" fill="white" />
          <circle cx="1295" cy="576" r="5" fill="white" />
        </svg>

        <motion.article
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="pointer-events-auto absolute right-[7%] top-[31%] flex h-[112px] w-[250px] items-center gap-5 rounded-xl border border-white/25 bg-[linear-gradient(115deg,rgba(255,255,255,0.12),rgba(0,0,0,0.18))] px-5 shadow-[0_20px_60px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/20 text-white/60">
            <TrendingUp className="h-7 w-7" strokeWidth={1.7} />
          </span>
          <span>
            <span className="block text-[12px] text-white/80">Workflows Deployed</span>
            <strong className="mt-1 block text-[27px] font-medium leading-none text-white">247+</strong>
            <span className="mt-2 block text-[11px] text-white/45">Across industries</span>
          </span>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.5 }}
          className="pointer-events-auto absolute bottom-[21%] right-[7%] flex h-[112px] w-[250px] items-center gap-5 rounded-xl border border-white/25 bg-[linear-gradient(115deg,rgba(255,255,255,0.12),rgba(0,0,0,0.18))] px-5 shadow-[0_20px_60px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/20 text-white/65">
            <Zap className="h-8 w-8 fill-current" strokeWidth={1.2} />
          </span>
          <span>
            <span className="block text-[12px] text-white/80">Time Saved</span>
            <strong className="mt-1 block text-[27px] font-medium leading-none text-white">10k+</strong>
            <span className="mt-2 block text-[11px] text-white/45">Hours automated</span>
          </span>
        </motion.article>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65 }}
        className="absolute left-6 right-6 top-[92px] z-20 flex min-h-[64px] items-center rounded-xl border border-white/[0.12] bg-black/45 px-5 backdrop-blur-2xl sm:left-auto sm:right-6 sm:top-[96px] sm:w-[450px] lg:right-[4.2%] lg:top-[108px] lg:h-[64px] lg:px-6"
      >
        <p className="w-[105px] shrink-0 text-[9px] font-medium uppercase leading-[1.45] tracking-[0.12em] text-white/45">
          Built for
          <br />
          teams using
        </p>
        <div className="flex flex-1 scale-90 items-center justify-between gap-3 text-white/40">
          <SlackMark />
          <HubSpotMark />
          <AirtableMark />
          <NotionMark />
          <DriveMark />
          <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.08em] text-white/45">
            + More
          </span>
        </div>
      </motion.div>

      <Sparkles className="absolute bottom-[28%] right-[25%] hidden h-4 w-4 text-white/25 lg:block" />
    </section>
  )
}
