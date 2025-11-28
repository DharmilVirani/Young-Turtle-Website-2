"use client"

import { useEffect, useState } from "react"

export function ContactHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-[var(--color-pearl)]">
      {/* Surface shimmer effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-aqua)]/5 via-transparent to-transparent" />
        {/* Animated light reflections */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-64 h-64 rounded-full animate-float-slow"
            style={{
              background: `radial-gradient(circle, rgba(168, 216, 230, 0.1) 0%, transparent 70%)`,
              left: `${10 + i * 20}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.7}s`,
            }}
          />
        ))}
      </div>

      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/placeholder.svg?key=fv5hj"
          alt="Surface water shimmering"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-pearl)]/90 to-[var(--color-pearl)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/50 uppercase mb-8">
            Return to Surface
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[var(--color-ocean-ink)] mb-8">
            Get in
            <br />
            <span className="text-[var(--color-ocean-ink)]/60">Touch</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto leading-relaxed">
            Every meaningful journey begins with connection. We welcome conversations that explore depth.
          </p>
        </div>
      </div>
    </section>
  )
}
