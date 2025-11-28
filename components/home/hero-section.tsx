"use client"

import { useEffect, useState } from "react"
import { useParallax } from "@/hooks/use-parallax"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const parallaxOffset = useParallax(0.3)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-pearl)]">
      {/* Animated Background Layers */}
      <div className="absolute inset-0">
        {/* Light rays */}
        <div className="absolute inset-0 opacity-30" style={{ transform: `translateY(${parallaxOffset * 0.5}px)` }}>
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-[var(--color-aqua)] via-transparent to-transparent" />
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-[var(--color-aqua)] via-transparent to-transparent opacity-60" />
          <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-[var(--color-aqua)] via-transparent to-transparent" />
        </div>

        {/* Floating bubbles */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-[var(--color-aqua)]/10 animate-float-slow"
              style={{
                width: `${20 + i * 10}px`,
                height: `${20 + i * 10}px`,
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* Ocean gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-pearl)] to-[var(--color-pearl)]" />
      </div>

      {/* Turtle Illustration */}
      <div
        className="absolute opacity-10"
        style={{
          transform: `translateY(${parallaxOffset}px)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <svg viewBox="0 0 400 400" className="w-[600px] h-[600px] lg:w-[800px] lg:h-[800px]">
          {/* Turtle shell pattern */}
          <ellipse cx="200" cy="200" rx="120" ry="100" fill="none" stroke="var(--color-ocean-ink)" strokeWidth="1" />
          <ellipse cx="200" cy="200" rx="80" ry="60" fill="none" stroke="var(--color-ocean-ink)" strokeWidth="0.5" />
          {/* Shell hexagon pattern */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <line
              key={i}
              x1="200"
              y1="200"
              x2={200 + 100 * Math.cos((angle * Math.PI) / 180)}
              y2={200 + 80 * Math.sin((angle * Math.PI) / 180)}
              stroke="var(--color-ocean-ink)"
              strokeWidth="0.5"
            />
          ))}
          {/* Head */}
          <ellipse cx="320" cy="180" rx="30" ry="20" fill="none" stroke="var(--color-ocean-ink)" strokeWidth="1" />
          {/* Flippers */}
          <path
            d="M120 160 Q80 140 60 160 Q80 180 120 170"
            fill="none"
            stroke="var(--color-ocean-ink)"
            strokeWidth="1"
          />
          <path
            d="M120 240 Q80 260 60 240 Q80 220 120 230"
            fill="none"
            stroke="var(--color-ocean-ink)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="mb-8">
            <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/50 uppercase">
              Quantitative Research
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-[var(--color-ocean-ink)] mb-8 text-balance">
            Depth Reveals
            <br />
            <span className="text-[var(--color-ocean-ink)]/70">Value.</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto leading-relaxed mb-12">
            Navigating the complexity of Indian markets with patience, precision, and the wisdom of slow, deliberate
            research.
          </p>

          <div className="flex items-center justify-center gap-6">
            <a
              href="/research"
              className="group relative px-8 py-4 text-sm font-light tracking-wide text-[var(--color-ocean-ink)] border border-[var(--color-ocean-ink)]/20 rounded-full overflow-hidden transition-all duration-500 hover:border-[var(--color-coral-gold)]"
            >
              <span className="relative z-10">Explore Research</span>
              <div className="absolute inset-0 bg-[var(--color-coral-gold)]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </a>
            <a
              href="/about"
              className="text-sm font-light tracking-wide text-[var(--color-ocean-ink)]/60 hover:text-[var(--color-ocean-ink)] transition-colors duration-300"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-float">
        <ChevronDown size={24} className="text-[var(--color-ocean-ink)]/30" />
      </div>
    </section>
  )
}
