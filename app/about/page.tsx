import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { OceanEthos } from "@/components/about/ocean-ethos"
import { EvolutionMap } from "@/components/about/evolution-map"
import { TurtlePhilosophy } from "@/components/about/turtle-philosophy"
import { PrinciplesCarousel } from "@/components/about/principles-carousel"

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <AboutHero />
        <OceanEthos />
        <EvolutionMap />
        <TurtlePhilosophy />
        <PrinciplesCarousel />
      </main>
      <Footer />
    </>
  )
}
