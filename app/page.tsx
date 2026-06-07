import { BentoGrid } from "@/components/BentoGrid"
import { CtaBanner } from "@/components/CtaBanner"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { LogoStrip } from "@/components/LogoStrip"
import { Navbar } from "@/components/Navbar"
import { Pricing } from "@/components/Pricing"
import { Process } from "@/components/Process"
import { Testimonials } from "@/components/Testimonials"
import { UseCases } from "@/components/UseCases"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text-primary">
      <Navbar />
      <Hero />
      <div className="relative z-10 bg-background">
        <LogoStrip />
        <BentoGrid />
        <Process />
        <UseCases />
        <Testimonials />
        <Pricing />
        <CtaBanner />
        <Footer />
      </div>
    </main>
  )
}
