"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const notes = [
  {
    id: 1,
    title: "Liquidity Tides",
    excerpt: "Understanding the ebb and flow of market liquidity in Indian equities...",
    date: "Nov 2024",
    category: "Market Structure",
  },
  {
    id: 2,
    title: "Volatility Currents",
    excerpt: "Regime detection models for the NSE: identifying calm waters and storms...",
    date: "Oct 2024",
    category: "Risk",
  },
  {
    id: 3,
    title: "Structural Flow",
    excerpt: "Order flow imbalance as a predictor of short-term price movements...",
    date: "Sep 2024",
    category: "Microstructure",
  },
  {
    id: 4,
    title: "Depth Mapping",
    excerpt: "A new framework for visualizing cross-sectional factor exposures...",
    date: "Aug 2024",
    category: "Factors",
  },
]

export function DeepLabNotes() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
              From the Lab
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
              Deep Lab Notes
            </h2>
          </div>
          <a
            href="/insights"
            className="text-sm font-light text-[var(--color-ocean-ink)]/60 hover:text-[var(--color-ocean-ink)] transition-colors border-b border-[var(--color-mist)] hover:border-[var(--color-coral-gold)] pb-1"
          >
            View All Research
          </a>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notes.map((note, index) => (
            <article
              key={note.id}
              className={`group relative p-8 rounded-2xl border border-[var(--color-mist)] bg-[var(--color-pearl)] overflow-hidden transition-all duration-700 hover:border-[var(--color-aqua)]/50 hover:shadow-lg ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Paper texture effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-aqua)]/5 to-transparent" />
              </div>

              {/* Unfolding reveal animation */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[var(--color-mist)]/30 origin-top-right transform rotate-0 group-hover:rotate-[-20deg] transition-transform duration-500" />
              </div>

              <div className="relative">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-light text-[var(--color-aqua)]">{note.category}</span>
                  <span className="text-xs font-light text-[var(--color-ocean-ink)]/30">{note.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-light text-[var(--color-ocean-ink)] mb-3 group-hover:text-[var(--color-ocean-ink)] transition-colors">
                  {note.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 leading-relaxed mb-6">
                  {note.excerpt}
                </p>

                {/* Read more */}
                <span className="inline-flex items-center gap-2 text-sm font-light text-[var(--color-coral-gold)]">
                  Read Note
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
