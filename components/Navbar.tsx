import { ArrowUpRight } from "lucide-react"

export function Navbar() {
  const links = [
    { href: "#services", label: "Services" },
    { href: "#use-cases", label: "Solutions" },
    { href: "#process", label: "Process" },
    { href: "#testimonials", label: "Case Studies" },
    { href: "#footer", label: "About" },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-[clamp(16px,3vw,42px)] pt-4">
      <nav className="mx-auto flex h-[clamp(64px,5.5vw,78px)] max-w-[1360px] items-center justify-between rounded-[22px] border border-white/[0.2] bg-[linear-gradient(105deg,rgba(255,255,255,0.09),rgba(0,0,0,0.12)_40%,rgba(255,255,255,0.03))] px-[clamp(18px,2.5vw,34px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl">
        <a href="#" aria-label="Akram Automations home" className="block shrink-0">
          <span className="block font-serif text-[clamp(18px,1.5vw,23px)] italic leading-none text-white">
            Akram Automations
          </span>
          <span className="mt-1.5 block text-[clamp(9px,.8vw,12px)] leading-none text-white/55">
            AI Automation Studio
          </span>
        </a>

        <div className="hidden items-center gap-[clamp(24px,3.5vw,48px)] lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[clamp(12px,1vw,14px)] font-normal text-white/88 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#pricing"
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-3 rounded-xl border border-white/[0.24] bg-white/[0.035] px-[clamp(14px,1.6vw,22px)] text-[clamp(11px,.95vw,14px)] font-medium text-white/90 transition hover:bg-white/[0.08] md:min-h-[46px]"
        >
          Book a Free Audit
          <ArrowUpRight className="h-4 w-4 text-white/75" aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
