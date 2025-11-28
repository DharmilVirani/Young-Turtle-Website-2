"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const collaborations = [
  {
    id: 1,
    title: "Institutional Research",
    description: "Deep quantitative analysis tailored for institutional investors.",
    icon: "building",
  },
  {
    id: 2,
    title: "Model Review",
    description: "Independent evaluation and validation of existing trading models.",
    icon: "search",
  },
  {
    id: 3,
    title: "Market Pattern Consult",
    description: "Advisory on emerging patterns and structural shifts in Indian markets.",
    icon: "chart",
  },
  {
    id: 4,
    title: "Strategic Partnerships",
    description: "Long-term collaboration for comprehensive research programs.",
    icon: "handshake",
  },
]

function CollaborationIcon({ type }: { type: string }) {
  return (
    <div className="w-12 h-12 rounded-full bg-[var(--color-mist)]/50 flex items-center justify-center group-hover:bg-[var(--color-aqua)]/20 transition-colors duration-300">
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-[var(--color-ocean-ink)]/50 group-hover:text-[var(--color-ocean-ink)] transition-colors"
      >
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.3" />
      </svg>
    </div>
  )
}

export function CollaborationTypes() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[var(--color-pearl)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            How We Work
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Collaboration Types
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collaborations.map((collab, index) => (
            <div
              key={collab.id}
              className={`group relative p-8 rounded-2xl border border-[var(--color-mist)] bg-[var(--color-pearl)] overflow-hidden transition-all duration-700 hover:border-[var(--color-aqua)]/50 hover:shadow-lg ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Ripple effect on hover */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[var(--color-aqua)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="relative flex items-start gap-6">
                <CollaborationIcon type={collab.icon} />

                <div className="flex-1">
                  <h3 className="text-xl font-light text-[var(--color-ocean-ink)] mb-2 group-hover:text-[var(--color-ocean-ink)] transition-colors">
                    {collab.title}
                  </h3>
                  <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 leading-relaxed">
                    {collab.description}
                  </p>
                </div>

                {/* Arrow */}
                <svg
                  className="w-5 h-5 text-[var(--color-coral-gold)] opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
