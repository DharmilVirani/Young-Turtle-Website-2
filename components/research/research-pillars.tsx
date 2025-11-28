"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const pillars = [
  {
    id: 1,
    title: "Statistical Arbitrage",
    description: "Exploiting pricing inefficiencies through quantitative models.",
    icon: "waves",
  },
  {
    id: 2,
    title: "Factor Analysis",
    description: "Decomposing returns into fundamental and technical drivers.",
    icon: "layers",
  },
  {
    id: 3,
    title: "Market Microstructure",
    description: "Understanding order flow and price formation dynamics.",
    icon: "structure",
  },
  {
    id: 4,
    title: "Volatility Modeling",
    description: "Capturing regime changes and tail risk patterns.",
    icon: "pulse",
  },
  {
    id: 5,
    title: "Behavioral Signals",
    description: "Quantifying sentiment and crowd psychology effects.",
    icon: "mind",
  },
  {
    id: 6,
    title: "Alternative Data",
    description: "Extracting alpha from non-traditional data sources.",
    icon: "data",
  },
]

function PillarIcon({ type }: { type: string }) {
  return (
    <div className="w-12 h-12 flex items-center justify-center">
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-aqua)" strokeWidth="1" strokeOpacity="0.3" />
        <circle cx="24" cy="24" r="14" fill="none" stroke="var(--color-aqua)" strokeWidth="1" strokeOpacity="0.2" />
        <circle cx="24" cy="24" r="4" fill="var(--color-aqua)" fillOpacity="0.5" />
      </svg>
    </div>
  )
}

export function ResearchPillars() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[var(--color-pearl)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
            Core Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Six Research Pillars
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`group relative p-8 rounded-2xl border border-[var(--color-mist)] hover:border-[var(--color-aqua)]/50 bg-[var(--color-pearl)] transition-all duration-700 hover:shadow-lg hover:shadow-[var(--color-aqua)]/5 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-[var(--color-aqua)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <PillarIcon type={pillar.icon} />

                <h3 className="text-lg font-light text-[var(--color-ocean-ink)] mt-6 mb-3">{pillar.title}</h3>

                <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
