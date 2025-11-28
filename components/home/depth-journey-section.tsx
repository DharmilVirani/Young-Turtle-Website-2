"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { useParallax } from "@/hooks/use-parallax"

export function DepthJourneySection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })
  const parallaxOffset = useParallax(0.2)

  return (
    <section
      ref={ref}
      className="relative py-32 lg:py-48 overflow-hidden bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/30"
    >
      {/* Parallax Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Layer 1: Coral silhouettes */}
        <div
          className="absolute bottom-0 left-0 right-0 h-64 opacity-10"
          style={{ transform: `translateX(${parallaxOffset * 0.1}px)` }}
        >
          <svg viewBox="0 0 1440 256" className="w-full h-full" preserveAspectRatio="none">
            <path
              d="M0,256 L0,200 C100,180 200,220 300,200 C400,180 500,120 600,160 C700,200 800,140 900,180 C1000,220 1100,160 1200,200 C1300,240 1400,180 1440,200 L1440,256 Z"
              fill="var(--color-ocean-ink)"
            />
          </svg>
        </div>

        {/* Layer 2: Reef shapes */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48 opacity-5"
          style={{ transform: `translateX(${-parallaxOffset * 0.15}px)` }}
        >
          <svg viewBox="0 0 1440 192" className="w-full h-full" preserveAspectRatio="none">
            <path
              d="M0,192 L0,150 Q180,100 360,150 Q540,200 720,130 Q900,60 1080,150 Q1260,240 1440,150 L1440,192 Z"
              fill="var(--color-aqua)"
            />
          </svg>
        </div>

        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[var(--color-aqua)]/20 animate-float-slow"
            style={{
              left: `${8 + i * 8}%`,
              top: `${30 + (i % 4) * 15}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}

        {/* Light rays */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute top-0 left-1/3 w-32 h-full bg-gradient-to-b from-[var(--color-aqua)] via-transparent to-transparent"
            style={{
              transform: `rotate(15deg) translateY(${parallaxOffset * 0.3}px)`,
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute top-0 right-1/3 w-24 h-full bg-gradient-to-b from-[var(--color-aqua)] via-transparent to-transparent"
            style={{
              transform: `rotate(-10deg) translateY(${parallaxOffset * 0.2}px)`,
              filter: "blur(30px)",
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-light text-[var(--color-ocean-ink)] leading-relaxed tracking-tight">
            "The deeper we look,
            <br />
            <span className="text-[var(--color-ocean-ink)]/60">the clearer the truth becomes."</span>
          </blockquote>

          <div className="mt-12 flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-[var(--color-coral-gold)]/50" />
            <span className="text-xs font-light tracking-[0.2em] text-[var(--color-ocean-ink)]/40 uppercase">
              Research Philosophy
            </span>
            <div className="w-12 h-px bg-[var(--color-coral-gold)]/50" />
          </div>
        </div>
      </div>
    </section>
  )
}
