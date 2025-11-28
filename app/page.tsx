import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { DepthJourneySection } from "@/components/home/depth-journey-section"
import { OceanMetricsSection } from "@/components/home/ocean-metrics-section"
import { DiveTimelineSection } from "@/components/home/dive-timeline-section"
import { OceanPathSection } from "@/components/home/ocean-path-section"

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <DepthJourneySection />
        <OceanMetricsSection />
        <DiveTimelineSection />
        <OceanPathSection />
      </main>
      <Footer />
    </>
  )
}
