"use client"

import { useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const layers = [
  { id: 1, name: "Data Surface", depth: 0, description: "Raw market data collection and aggregation" },
  { id: 2, name: "Preprocessing Layer", depth: 15, description: "Data cleaning, normalization, and validation" },
  { id: 3, name: "Noise Filtration", depth: 30, description: "Removing spurious signals and outliers" },
  { id: 4, name: "Signal Isolation", depth: 50, description: "Extracting meaningful patterns from noise" },
  { id: 5, name: "Backtesting Depth", depth: 70, description: "Historical validation and stress testing" },
  { id: 6, name: "Volatility Shell", depth: 85, description: "Risk modeling and regime detection" },
  { id: 7, name: "Risk Chamber", depth: 95, description: "Portfolio construction and risk controls" },
  { id: 8, name: "Deployment Reef", depth: 100, description: "Live implementation with monitoring" },
]

export function SonarFlowchart() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.1 })
  const [expandedLayer, setExpandedLayer] = useState<number | null>(null)

  return (
    <section
      ref={ref}
      className="py-24 lg:py-40 bg-gradient-to-b from-[var(--color-pearl)] via-[var(--color-mist)]/20 to-[var(--color-pearl)]"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            The Process
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight mb-4">
            Interactive Sonar Flowchart
          </h2>
          <p className="text-[var(--color-ocean-ink)]/50 font-light">Click each layer to explore our research depth</p>
        </div>

        {/* Flowchart */}
        <div className="relative">
          {/* Central depth line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-aqua)] via-[var(--color-ocean-ink)]/30 to-[var(--color-ocean-ink)]/60 -translate-x-px" />

          {/* Depth markers */}
          <div className="absolute left-1/2 -translate-x-12 top-0 bottom-0 flex flex-col justify-between py-4 pointer-events-none">
            {[0, 25, 50, 75, 100].map((depth) => (
              <span key={depth} className="text-[10px] font-light text-[var(--color-ocean-ink)]/30">
                -{depth}m
              </span>
            ))}
          </div>

          {/* Layers */}
          <div className="space-y-4">
            {layers.map((layer, index) => {
              const isExpanded = expandedLayer === layer.id
              const bgDarkness = layer.depth / 100

              return (
                <div
                  key={layer.id}
                  className={`relative transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <button
                    onClick={() => setExpandedLayer(isExpanded ? null : layer.id)}
                    className={`w-full relative flex items-center gap-6 p-6 rounded-xl border transition-all duration-500 group ${
                      isExpanded
                        ? "border-[var(--color-aqua)] bg-[var(--color-pearl)] shadow-lg"
                        : "border-[var(--color-mist)] hover:border-[var(--color-aqua)]/50"
                    }`}
                    style={{
                      background: isExpanded ? undefined : `rgba(27, 43, 52, ${bgDarkness * 0.05})`,
                    }}
                  >
                    {/* Ripple indicator */}
                    <div className="relative flex-shrink-0">
                      <div
                        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                          isExpanded
                            ? "border-[var(--color-coral-gold)] bg-[var(--color-coral-gold)]/10"
                            : "border-[var(--color-aqua)]/50 group-hover:border-[var(--color-aqua)]"
                        }`}
                      >
                        <span className="text-xs font-light text-[var(--color-ocean-ink)]">{layer.id}</span>
                      </div>
                      {isExpanded && (
                        <div className="absolute inset-0 rounded-full border border-[var(--color-coral-gold)] animate-ripple" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-left">
                      <h3 className="text-lg font-light text-[var(--color-ocean-ink)]">{layer.name}</h3>
                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          isExpanded ? "max-h-20 mt-2" : "max-h-0"
                        }`}
                      >
                        <p className="text-sm font-light text-[var(--color-ocean-ink)]/60">{layer.description}</p>
                      </div>
                    </div>

                    {/* Depth indicator */}
                    <div className="flex-shrink-0 text-right">
                      <span className="text-sm font-light text-[var(--color-aqua)]/60">-{layer.depth}m</span>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
