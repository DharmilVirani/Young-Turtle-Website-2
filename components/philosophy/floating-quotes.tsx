"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const quotes = [
  "Depth is intelligence.",
  "Noise stays at the surface.",
  "Patience unlocks hidden value.",
  "Still waters reveal truth.",
  "Accuracy is quiet.",
]

export function FloatingQuotes() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-32 lg:py-48 bg-[var(--color-pearl)] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            Wisdom
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Guiding Words
          </h2>
        </div>

        {/* Floating Quotes */}
        <div className="space-y-16">
          {quotes.map((quote, index) => (
            <div key={index} className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
              <blockquote
                className={`relative max-w-xl transition-all duration-1000 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{
                  transitionDelay: `${index * 200}ms`,
                  animationName: isVisible ? "waveFlow" : "none",
                  animationDuration: `${4 + index * 0.5}s`,
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  animationDelay: `${index * 0.3}s`,
                }}
              >
                {/* Quote mark */}
                <span className="absolute -left-4 -top-4 text-6xl font-serif text-[var(--color-aqua)]/20">"</span>

                <p className="text-2xl md:text-3xl lg:text-4xl font-light text-[var(--color-ocean-ink)] leading-relaxed tracking-tight">
                  {quote}
                </p>

                {/* Decorative line */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-px w-12 bg-[var(--color-coral-gold)]/50" />
                  <div className="h-1 w-1 rounded-full bg-[var(--color-coral-gold)]/50" />
                </div>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
