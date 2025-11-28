"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function CalmPhilosophyFooter() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.5 })

  return (
    <section ref={ref} className="py-32 lg:py-48 bg-gradient-to-b from-[var(--color-mist)]/20 to-[var(--color-pearl)]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Wave divider */}
          <div className="flex justify-center mb-12">
            <svg viewBox="0 0 120 20" className="w-32 h-5 text-[var(--color-aqua)]/30">
              <path d="M0,10 Q15,5 30,10 T60,10 T90,10 T120,10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          <blockquote className="text-3xl md:text-4xl lg:text-5xl font-light text-[var(--color-ocean-ink)] tracking-tight leading-tight mb-8">
            "Stillness leads to clarity."
          </blockquote>

          <p className="text-[var(--color-ocean-ink)]/40 font-light text-lg">— The Young Turtle Way</p>

          {/* Turtle silhouette */}
          <div className="mt-16 flex justify-center opacity-20">
            <svg viewBox="0 0 80 60" className="w-20 h-15 text-[var(--color-ocean-ink)]">
              <ellipse cx="40" cy="35" rx="25" ry="18" fill="currentColor" />
              <circle cx="62" cy="30" r="8" fill="currentColor" />
              <ellipse cx="20" cy="25" rx="10" ry="5" fill="currentColor" />
              <ellipse cx="20" cy="45" rx="8" ry="4" fill="currentColor" />
              <ellipse cx="58" cy="48" rx="6" ry="3" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
