"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const milestones = [
  { year: "2012", title: "Foundation", description: "First signals from the deep" },
  { year: "2014", title: "First Insights", description: "Pattern recognition begins" },
  { year: "2016", title: "Deep Data Work", description: "Infrastructure for scale" },
  { year: "2018", title: "First Breakthrough", description: "Models prove themselves" },
  { year: "2021", title: "Institutional Adoption", description: "Trust earned through results" },
  { year: "2024", title: "Today", description: "Continuous exploration" },
]

export function EvolutionMap() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 lg:py-40 bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Research Evolution
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-aqua)] via-[var(--color-aqua)]/50 to-[var(--color-aqua)]/20 md:-translate-x-px" />

          {/* Milestones */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`relative flex items-center gap-8 md:gap-0 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Left Content (desktop) */}
                <div
                  className={`hidden md:block w-1/2 pr-12 text-right ${
                    index % 2 === 0 ? "" : "order-2 text-left pl-12 pr-0"
                  }`}
                >
                  <span className="text-sm font-light text-[var(--color-coral-gold)] tracking-wide">
                    {milestone.year}
                  </span>
                  <h3 className="text-xl font-light text-[var(--color-ocean-ink)] mt-1">{milestone.title}</h3>
                  <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 mt-2">{milestone.description}</p>
                </div>

                {/* Dot */}
                <div className="relative z-10 flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                  <div className="w-4 h-4 rounded-full bg-[var(--color-pearl)] border-2 border-[var(--color-aqua)]">
                    <div className="absolute inset-0 rounded-full bg-[var(--color-aqua)]/30 animate-ripple" />
                  </div>
                </div>

                {/* Mobile Content */}
                <div className="md:hidden">
                  <span className="text-sm font-light text-[var(--color-coral-gold)] tracking-wide">
                    {milestone.year}
                  </span>
                  <h3 className="text-lg font-light text-[var(--color-ocean-ink)] mt-1">{milestone.title}</h3>
                  <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 mt-1">{milestone.description}</p>
                </div>

                {/* Spacer (desktop) */}
                <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? "order-2" : ""}`} />
              </div>
            ))}
          </div>

          {/* Depth indicator */}
          <div className="absolute left-8 md:left-1/2 -bottom-8 md:-translate-x-1/2 flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-[var(--color-aqua)]/50" />
            <div className="w-2 h-2 rounded-full bg-[var(--color-aqua)]/30 mt-2" />
            <div className="w-1 h-1 rounded-full bg-[var(--color-aqua)]/20 mt-2" />
          </div>
        </div>
      </div>
    </section>
  )
}
