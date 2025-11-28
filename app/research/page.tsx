import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ResearchHero } from "@/components/research/research-hero"
import { ResearchPillars } from "@/components/research/research-pillars"
import { SonarFlowchart } from "@/components/research/sonar-flowchart"
import { AnimatedCharts } from "@/components/research/animated-charts"
import { DeepLabNotes } from "@/components/research/deep-lab-notes"

export default function ResearchPage() {
  return (
    <>
      <Navigation />
      <main>
        <ResearchHero />
        <ResearchPillars />
        <SonarFlowchart />
        <AnimatedCharts />
        <DeepLabNotes />
      </main>
      <Footer />
    </>
  )
}
