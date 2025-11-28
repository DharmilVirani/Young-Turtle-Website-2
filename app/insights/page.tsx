import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { InsightsHero } from "@/components/insights/insights-hero"
import { InsightsMasonry } from "@/components/insights/insights-masonry"
import { MonthlySlider } from "@/components/insights/monthly-slider"
import { DepthTimeline } from "@/components/insights/depth-timeline"
import { WhitepaperShelf } from "@/components/insights/whitepaper-shelf"

export default function InsightsPage() {
  return (
    <>
      <Navigation />
      <main>
        <InsightsHero />
        <InsightsMasonry />
        <MonthlySlider />
        <DepthTimeline />
        <WhitepaperShelf />
      </main>
      <Footer />
    </>
  )
}
