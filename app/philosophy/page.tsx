import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PhilosophyHero } from "@/components/philosophy/philosophy-hero"
import { DepthVirtues } from "@/components/philosophy/depth-virtues"
import { FloatingQuotes } from "@/components/philosophy/floating-quotes"
import { DualImagery } from "@/components/philosophy/dual-imagery"
import { PhilosophyEssay } from "@/components/philosophy/philosophy-essay"

export default function PhilosophyPage() {
  return (
    <>
      <Navigation />
      <main>
        <PhilosophyHero />
        <DepthVirtues />
        <FloatingQuotes />
        <DualImagery />
        <PhilosophyEssay />
      </main>
      <Footer />
    </>
  )
}
