"use client"

import { useRef, useEffect, useState } from "react"

const stages = [
  { id: 1, title: "Surface Noise", description: "Raw market data and initial observations" },
  { id: 2, title: "Data Cleansing", description: "Filtering and normalizing datasets" },
  { id: 3, title: "Signal Exploration", description: "Identifying potential patterns" },
  { id: 4, title: "Deep Pattern Analysis", description: "Statistical validation of signals" },
  { id: 5, title: "Backtesting Depths", description: "Historical performance testing" },
  { id: 6, title: "Model Refinement", description: "Optimization and stress testing" },
  { id: 7, title: "Strategic Deployment", description: "Live implementation with controls" },
]

export function DiveTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionTop = rect.top
      const sectionHeight = rect.height

      // Calculate progress through section
      const progress = Math.max(0, Math.min(1, (windowHeight - sectionTop) / (windowHeight + sectionHeight)))
      setScrollProgress(progress)

      // Calculate active stage
      const newIndex = Math.floor(progress * stages.length)
      setActiveIndex(Math.min(newIndex, stages.length - 1))
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Calculate background darkness based on progress
  const bgOpacity = Math.min(scrollProgress * 0.15, 0.1)

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 overflow-hidden transition-colors duration-500"
      style={{
        backgroundColor: `rgba(27, 43, 52, ${bgOpacity})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            The Descent
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight mb-4">
            Dive Timeline
          </h2>
          <p className="text-[var(--color-ocean-ink)]/50 font-light max-w-xl mx-auto">
            From surface noise to strategic deployment — each layer reveals deeper insights.
          </p>
        </div>

        {/* Horizontal Scroll Timeline */}
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-12 left-0 right-0 h-px bg-[var(--color-mist)]">
            <div
              className="h-full bg-[var(--color-coral-gold)] transition-all duration-300"
              style={{ width: `${(activeIndex / (stages.length - 1)) * 100}%` }}
            />
          </div>

          {/* Stages */}
          <div className="flex gap-8 lg:gap-12 overflow-x-auto pb-8 scrollbar-hide">
            {stages.map((stage, index) => {
              const isActive = index <= activeIndex
              const isCurrent = index === activeIndex

              return (
                <div
                  key={stage.id}
                  className={`flex-shrink-0 w-48 lg:w-56 transition-all duration-500 ${
                    isActive ? "opacity-100" : "opacity-40"
                  }`}
                >
                  {/* Depth indicator dot */}
                  <div className="relative flex justify-center mb-8">
                    <div
                      className={`w-6 h-6 rounded-full border-2 transition-all duration-500 ${
                        isCurrent
                          ? "bg-[var(--color-coral-gold)] border-[var(--color-coral-gold)] scale-125"
                          : isActive
                            ? "bg-[var(--color-aqua)] border-[var(--color-aqua)]"
                            : "bg-transparent border-[var(--color-mist)]"
                      }`}
                    >
                      {isCurrent && (
                        <div className="absolute inset-0 rounded-full border-2 border-[var(--color-coral-gold)] animate-ripple" />
                      )}
                    </div>

                    {/* Depth level indicator */}
                    <div className="absolute -right-2 -top-6 text-[10px] font-light text-[var(--color-ocean-ink)]/30">
                      -{index * 15}m
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3
                      className={`text-sm font-medium tracking-wide mb-2 transition-colors duration-500 ${
                        isCurrent ? "text-[var(--color-ocean-ink)]" : "text-[var(--color-ocean-ink)]/70"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className="text-xs font-light text-[var(--color-ocean-ink)]/50 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
