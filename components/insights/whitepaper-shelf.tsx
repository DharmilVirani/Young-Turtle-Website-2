"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { FileText, Download } from "lucide-react"

const whitepapers = [
  {
    id: 1,
    title: "Factor Investing in Indian Equities",
    subtitle: "A Comprehensive Framework",
    pages: 42,
    year: "2024",
  },
  {
    id: 2,
    title: "Market Microstructure",
    subtitle: "Order Flow and Price Formation",
    pages: 38,
    year: "2024",
  },
  {
    id: 3,
    title: "Volatility Modeling",
    subtitle: "Regime Detection Methods",
    pages: 56,
    year: "2023",
  },
  {
    id: 4,
    title: "Behavioral Finance",
    subtitle: "Quantifying Sentiment Signals",
    pages: 34,
    year: "2023",
  },
]

export function WhitepaperShelf() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-gradient-to-b from-[var(--color-mist)]/20 to-[var(--color-pearl)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
            Deep Research
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Whitepaper Collection
          </h2>
        </div>

        {/* Shelf Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whitepapers.map((paper, index) => (
            <div
              key={paper.id}
              className={`group relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Paper Card - Styled like a shell/stone */}
              <div className="relative p-6 pb-8 rounded-2xl border border-[var(--color-mist)] bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/30 overflow-hidden transition-all duration-500 hover:border-[var(--color-aqua)]/50 hover:shadow-lg hover:-translate-y-2">
                {/* Decorative top curve */}
                <div className="absolute top-0 left-0 right-0 h-16 overflow-hidden">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-16 rounded-full bg-[var(--color-aqua)]/5" />
                </div>

                {/* Icon */}
                <div className="relative flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-mist)]/50 flex items-center justify-center group-hover:bg-[var(--color-aqua)]/20 transition-colors duration-300">
                    <FileText
                      size={24}
                      className="text-[var(--color-ocean-ink)]/40 group-hover:text-[var(--color-ocean-ink)] transition-colors"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <span className="text-xs font-light text-[var(--color-aqua)]">
                    {paper.year} · {paper.pages} pages
                  </span>
                  <h3 className="text-lg font-light text-[var(--color-ocean-ink)] mt-3 mb-1">{paper.title}</h3>
                  <p className="text-sm font-light text-[var(--color-ocean-ink)]/50">{paper.subtitle}</p>
                </div>

                {/* Download Button - appears on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[var(--color-pearl)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full flex items-center justify-center gap-2 py-2 text-sm font-light text-[var(--color-coral-gold)] hover:text-[var(--color-ocean-ink)] transition-colors">
                    <Download size={16} />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
