"use client"

import { useEffect, useState } from "react"
import { useParallax } from "@/hooks/use-parallax"

export function AboutHero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const parallaxOffset = useParallax(0.3)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[var(--color-pearl)]">
      {/* Background Video Placeholder - Gentle light rays */}
      <div className="absolute inset-0">
        <img
          src="/underwater-white-sand-ocean-floor-with-gentle-ligh.jpg"
          alt="Underwater light rays"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-pearl)]/80 via-[var(--color-pearl)]/60 to-[var(--color-pearl)]" />
      </div>

      {/* Animated light beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-full w-32 bg-gradient-to-b from-[var(--color-aqua)]/10 via-transparent to-transparent"
            style={{
              left: `${15 + i * 18}%`,
              transform: `rotate(${-15 + i * 5}deg) translateY(${parallaxOffset * 0.2}px)`,
              filter: "blur(20px)",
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
            Our Story
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[var(--color-ocean-ink)] mb-8">
            Born from
            <br />
            <span className="text-[var(--color-ocean-ink)]/60">Ocean Wisdom</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto leading-relaxed">
            Like the ancient sea turtle, we navigate the vast depths of financial markets with patience, resilience, and
            the wisdom earned over time.
          </p>
        </div>
      </div>
    </section>
  )
}
