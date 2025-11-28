"use client"

import { useEffect, useState } from "react"
import { useParallax } from "@/hooks/use-parallax"

export function PhilosophyHero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const parallaxOffset = useParallax(0.2)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[var(--color-pearl)]">
      {/* Animated sunbeams */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="absolute h-full origin-top"
            style={{
              left: `${10 + i * 13}%`,
              width: "2px",
              background: `linear-gradient(180deg, rgba(168, 216, 230, ${0.3 - i * 0.03}) 0%, transparent 60%)`,
              transform: `rotate(${-8 + i * 2}deg) translateY(${parallaxOffset * 0.3}px)`,
              filter: "blur(8px)",
            }}
          />
        ))}
      </div>

      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/placeholder.svg?key=9z32n"
          alt="Sunbeams through deep blue water"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-pearl)]/90 via-[var(--color-pearl)]/70 to-[var(--color-pearl)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/50 uppercase mb-8">
            Our Beliefs
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[var(--color-ocean-ink)] mb-8">
            Investment
            <br />
            <span className="text-[var(--color-ocean-ink)]/60">Philosophy</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto leading-relaxed">
            Guided by principles as ancient as the ocean itself — stillness, patience, and the wisdom that comes from
            deep observation.
          </p>
        </div>
      </div>
    </section>
  )
}
