"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const reasons = [
  {
    title: "Longevity",
    description:
      "Sea turtles have existed for over 100 million years. We build strategies meant to endure, not just perform.",
  },
  {
    title: "Slow Research",
    description: "The turtle moves deliberately, never rushing. Our research process mirrors this — depth over speed.",
  },
  {
    title: "Depth Navigation",
    description: "Turtles dive to extraordinary depths. We explore layers of data most never reach.",
  },
  {
    title: "Ancient Wisdom",
    description: "Survival across eons requires adaptation and insight. We honor timeless principles.",
  },
  {
    title: "Clarity Through Time",
    description: "The turtle's journey reveals patterns only visible to those who observe long enough.",
  },
]

export function TurtlePhilosophy() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={ref} className="py-24 lg:py-40 bg-[var(--color-pearl)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Large Question */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-6">
              Philosophy
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[var(--color-ocean-ink)] tracking-tight leading-tight mb-8">
              Why the
              <br />
              <span className="text-[var(--color-ocean-ink)]/50">Turtle?</span>
            </h2>

            <p className="text-lg font-light text-[var(--color-ocean-ink)]/60 leading-relaxed">
              In a world obsessed with speed, the turtle teaches us that true mastery comes from patience. The markets
              reward those who understand this ancient truth.
            </p>

            {/* Decorative turtle illustration */}
            <div className="mt-12 relative">
              <svg viewBox="0 0 200 150" className="w-48 h-36 text-[var(--color-aqua)]/20">
                <ellipse cx="100" cy="80" rx="60" ry="45" fill="currentColor" />
                <ellipse cx="100" cy="80" rx="40" ry="28" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="155" cy="65" r="15" fill="currentColor" />
                <ellipse cx="50" cy="60" rx="20" ry="10" fill="currentColor" />
                <ellipse cx="50" cy="100" rx="18" ry="8" fill="currentColor" />
                <ellipse cx="145" cy="110" rx="15" ry="8" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Right: Reasons */}
          <div className="space-y-8">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className={`group p-6 rounded-xl border border-[var(--color-mist)] hover:border-[var(--color-aqua)]/50 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <span className="text-xs font-light text-[var(--color-aqua)]/60 mt-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-light text-[var(--color-ocean-ink)] mb-2 group-hover:text-[var(--color-ocean-ink)] transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
