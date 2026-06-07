"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter } from "lucide-react"

const columns = [
  {
    title: "Services",
    links: [
      "Workflow Architecture",
      "N8N Deployment",
      "API Integration",
      "AI Agents",
      "Custom Nodes",
    ],
  },
  {
    title: "Company",
    links: ["About", "Process", "Blog", "Careers"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  },
]

export function Footer() {
  return (
    <motion.footer
      id="footer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      className="bg-background px-6 py-16 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div>
            <a href="#" aria-label="flowstate home" className="block">
              <span className="block font-serif text-[20px] italic leading-none text-text-primary">
                flowstate
              </span>
              <span className="mt-3 block max-w-[260px] text-[13px] leading-[1.6] text-text-tertiary">
                AI Automation · N8N workflows engineered to run themselves.
              </span>
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:min-w-[560px]">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[13px] font-medium text-text-primary">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-[14px] text-text-tertiary transition-colors duration-200 hover:text-text-secondary"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-surface-2 pt-6 md:flex-row md:items-center">
          <p className="text-[13px] text-text-tertiary">
            © 2025 Flowstate. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-text-tertiary">
            <a href="#" aria-label="X (Twitter)" className="transition-colors duration-200 hover:text-text-secondary">
              <Twitter className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a href="#" aria-label="LinkedIn" className="transition-colors duration-200 hover:text-text-secondary">
              <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a href="#" aria-label="GitHub" className="transition-colors duration-200 hover:text-text-secondary">
              <Github className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
