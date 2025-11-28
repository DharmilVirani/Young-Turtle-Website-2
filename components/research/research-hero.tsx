"use client"

import { useEffect, useState } from "react"

export function ResearchHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[var(--color-pearl)]">
      {/* Sonar wave background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-[var(--color-aqua)]/10"
            style={{
              width: `${200 + i * 150}px`,
              height: `${200 + i * 150}px`,
              animation: `sonarPulse ${3 + i * 0.5}s ease-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(var(--color-ocean-ink) 1px, transparent 1px),
              linear-gradient(90deg, var(--color-ocean-ink) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/50 uppercase mb-8">
            Deep Analysis
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[var(--color-ocean-ink)] mb-8">
            Research
            <br />
            <span className="text-[var(--color-ocean-ink)]/60">Methodology</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto leading-relaxed">
            Like sonar mapping the ocean floor, our research illuminates the hidden structures of Indian markets through
            systematic, layered analysis.
          </p>
        </div>
      </div>
    </section>
  )
}
