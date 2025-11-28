"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function OceanPathSection() {
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.3 })
  const { ref: textRef, isVisible: textVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.2 })

  return (
    <section className="relative py-24 lg:py-40 bg-[var(--color-pearl)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className={`relative aspect-[4/5] rounded-2xl overflow-hidden transition-all duration-1000 ${
              imageVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <img
              src="/sea-turtle-swimming-peacefully-in-clear-blue-ocean.jpg"
              alt="Sea turtle swimming peacefully"
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ocean-ink)]/20 to-transparent" />

            {/* Floating accent */}
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-[var(--color-pearl)]/90 backdrop-blur-sm rounded-xl">
              <p className="text-sm font-light text-[var(--color-ocean-ink)]/80 italic">
                "Like the turtle, we move with deliberate intention through the currents of the market."
              </p>
            </div>
          </div>

          {/* Text Content */}
          <div ref={textRef} className="lg:pl-8">
            <div
              className={`transition-all duration-1000 delay-200 ${
                textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-6">
                The Ocean Path
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[var(--color-ocean-ink)] tracking-tight mb-8 leading-tight">
                Navigating Complexity
                <br />
                <span className="text-[var(--color-ocean-ink)]/60">With Ancient Wisdom</span>
              </h2>

              <div className="space-y-6 text-[var(--color-ocean-ink)]/70 font-light leading-relaxed">
                <p>
                  The sea turtle has navigated Earth's oceans for over 100 million years, surviving through patience,
                  adaptation, and an innate understanding of the currents that guide its journey.
                </p>
                <p>
                  At Young Turtle, we embody these principles in our approach to quantitative research. We don't chase
                  surface-level volatility or react to market noise. Instead, we dive deep into the underlying
                  structures of Indian markets.
                </p>
                <p>
                  Our research methodology mirrors the turtle's journey — slow, deliberate, and guided by patterns that
                  have proven their worth across generations. We believe true alpha lies not in speed, but in depth.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-6">
                <a
                  href="/philosophy"
                  className="inline-flex items-center gap-2 text-sm font-light text-[var(--color-ocean-ink)] border-b border-[var(--color-coral-gold)] pb-1 hover:border-[var(--color-ocean-ink)] transition-colors duration-300"
                >
                  Explore Our Philosophy
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
