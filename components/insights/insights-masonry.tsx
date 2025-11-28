"use client"

import { useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const categories = [
  "All",
  "Depth Notes",
  "Behavioral Currents",
  "Structural Waves",
  "Backtesting Layers",
  "Risk Insights",
]

const insights = [
  {
    id: 1,
    title: "The Hidden Liquidity Patterns in Nifty 50",
    category: "Depth Notes",
    date: "Nov 2024",
    excerpt: "An exploration of intraday liquidity cycles and their predictive power for short-term price movements.",
    featured: true,
  },
  {
    id: 2,
    title: "Behavioral Anchoring in Indian Retail Investors",
    category: "Behavioral Currents",
    date: "Oct 2024",
    excerpt: "How psychological price anchors create exploitable patterns in mid-cap stocks.",
    featured: false,
  },
  {
    id: 3,
    title: "Volatility Regimes: A Deep Dive",
    category: "Risk Insights",
    date: "Oct 2024",
    excerpt: "Identifying and adapting to different volatility environments in Indian equities.",
    featured: false,
  },
  {
    id: 4,
    title: "Cross-Sectional Momentum Decay",
    category: "Structural Waves",
    date: "Sep 2024",
    excerpt: "Understanding why momentum signals fade and how to extend their effective life.",
    featured: true,
  },
  {
    id: 5,
    title: "The Art of Walk-Forward Validation",
    category: "Backtesting Layers",
    date: "Sep 2024",
    excerpt: "Robust backtesting methodologies that survive real-world implementation.",
    featured: false,
  },
  {
    id: 6,
    title: "Tail Risk in Emerging Markets",
    category: "Risk Insights",
    date: "Aug 2024",
    excerpt: "Preparing portfolios for extreme events specific to Indian market structure.",
    featured: false,
  },
]

export function InsightsMasonry() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.1 })
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredInsights = activeCategory === "All" ? insights : insights.filter((i) => i.category === activeCategory)

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-[var(--color-pearl)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-sm font-light rounded-full border transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[var(--color-ocean-ink)] text-[var(--color-pearl)] border-[var(--color-ocean-ink)]"
                  : "bg-transparent text-[var(--color-ocean-ink)]/60 border-[var(--color-mist)] hover:border-[var(--color-aqua)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredInsights.map((insight, index) => (
            <article
              key={insight.id}
              className={`group break-inside-avoid p-8 rounded-2xl border border-[var(--color-mist)] bg-[var(--color-pearl)] hover:border-[var(--color-aqua)]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-lg ${
                insight.featured ? "md:row-span-2" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Category Tag */}
              <span className="inline-block text-xs font-light tracking-wide text-[var(--color-aqua)] mb-4">
                {insight.category}
              </span>

              {/* Title */}
              <h3
                className={`font-light text-[var(--color-ocean-ink)] mb-4 group-hover:text-[var(--color-ocean-ink)] transition-colors ${
                  insight.featured ? "text-2xl" : "text-lg"
                }`}
              >
                {insight.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 leading-relaxed mb-6">
                {insight.excerpt}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-light text-[var(--color-ocean-ink)]/30">{insight.date}</span>
                <span className="inline-flex items-center gap-2 text-sm font-light text-[var(--color-coral-gold)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Read
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
