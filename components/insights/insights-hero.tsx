"use client"

import { useEffect, useState } from "react"

export function InsightsHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[var(--color-pearl)]">
      {/* Floating bubbles background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[var(--color-aqua)]/10 animate-float"
            style={{
              width: `${8 + (i % 4) * 6}px`,
              height: `${8 + (i % 4) * 6}px`,
              left: `${5 + i * 6.5}%`,
              top: `${20 + (i % 5) * 15}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${4 + (i % 3) * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/50 uppercase mb-8">
            Knowledge Archive
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[var(--color-ocean-ink)] mb-8">
            Insights from
            <br />
            <span className="text-[var(--color-ocean-ink)]/60">the Depths</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto leading-relaxed">
            Our collection of research notes, market observations, and analytical frameworks — surfaced from years of
            deep exploration.
          </p>
        </div>
      </div>
    </section>
  )
}
