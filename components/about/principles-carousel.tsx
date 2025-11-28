"use client"

import { useState, useEffect } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const principles = [
  { title: "Depth Over Speed", subtitle: "True insight requires time" },
  { title: "Clarity Over Noise", subtitle: "Signal emerges from stillness" },
  { title: "Silent Research", subtitle: "The best work speaks for itself" },
  { title: "Pure Signal", subtitle: "Removing what doesn't matter" },
  { title: "Long-Term Vision", subtitle: "Tomorrow's patterns, today" },
  { title: "Precision Discipline", subtitle: "Every decision deliberate" },
]

export function PrinciplesCarousel() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 })
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % principles.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-[var(--color-mist)]/30 to-[var(--color-pearl)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            Guiding Light
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Our Principles
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="flex gap-6 transition-transform duration-1000 ease-out">
            {[...principles, ...principles].map((principle, index) => {
              const isActive = index % principles.length === activeIndex

              return (
                <div
                  key={index}
                  className={`flex-shrink-0 w-72 md:w-80 p-8 rounded-2xl border transition-all duration-700 ${
                    isActive
                      ? "bg-[var(--color-pearl)] border-[var(--color-aqua)]/50 shadow-lg shadow-[var(--color-aqua)]/10"
                      : "bg-transparent border-[var(--color-mist)] opacity-50"
                  }`}
                  style={{
                    transform: `translateX(${-activeIndex * 100}%) translateY(${isActive ? -5 : 0}px)`,
                  }}
                >
                  <h3 className="text-xl font-light text-[var(--color-ocean-ink)] mb-2">{principle.title}</h3>
                  <p className="text-sm font-light text-[var(--color-ocean-ink)]/50">{principle.subtitle}</p>
                </div>
              )
            })}
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mt-12">
            {principles.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "bg-[var(--color-coral-gold)] w-8"
                    : "bg-[var(--color-mist)] hover:bg-[var(--color-aqua)]"
                }`}
                aria-label={`Go to principle ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
