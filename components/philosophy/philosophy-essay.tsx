"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const paragraphs = [
  "In the relentless pursuit of alpha, most market participants have forgotten the fundamental truth that guides all sustainable success: clarity emerges from stillness, not speed.",
  "The ocean teaches us this lesson daily. At the surface, waves crash and currents collide in apparent chaos. But descend just a few meters, and a different world reveals itself — one of calm, pattern, and profound order.",
  "Our investment philosophy mirrors this natural wisdom. We do not react to every headline or chase every trend. Instead, we observe, analyze, and wait for the moments when true value becomes visible.",
  "This approach requires something increasingly rare in modern finance: patience. The turtle does not rush. It has survived for over 100 million years by understanding that endurance, not speed, is the ultimate competitive advantage.",
  "We believe the same principle applies to quantitative research. The best signals are not found by moving fast, but by looking deep. And depth requires time, discipline, and an unwavering commitment to seeing what others miss.",
]

export function PhilosophyEssay() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.5,
  })

  return (
    <section className="py-24 lg:py-40 bg-[var(--color-pearl)]">
      <div className="max-w-3xl mx-auto px-6 lg:px-12" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
            Essay
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            The Deep Philosophy
          </h2>
        </div>

        {/* Essay Content */}
        <div className="space-y-8">
          {paragraphs.map((paragraph, index) => {
            return (
              <p
                key={index}
                className={`text-lg md:text-xl font-light text-[var(--color-ocean-ink)]/70 leading-relaxed transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: "100ms" }}
              >
                {index === 0 && (
                  <span className="text-4xl font-light text-[var(--color-ocean-ink)] float-left mr-3 leading-none">
                    {paragraph.charAt(0)}
                  </span>
                )}
                {index === 0 ? paragraph.slice(1) : paragraph}
              </p>
            )
          })}
        </div>

        {/* Signature */}
        <div className="mt-16 pt-8 border-t border-[var(--color-mist)] text-center">
          <p className="text-sm font-light text-[var(--color-ocean-ink)]/40 italic">— Young Turtle Research Team</p>
        </div>
      </div>
    </section>
  )
}
