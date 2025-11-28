"use client"

import { useRef, useEffect, useState } from "react"

const virtues = [
  {
    id: 1,
    name: "Stillness",
    description:
      "In the chaos of markets, stillness is power. We observe without reaction, allowing clarity to emerge from noise.",
    depth: 0,
  },
  {
    id: 2,
    name: "Patience",
    description:
      "True value reveals itself to those who wait. We resist the temptation of quick returns for lasting growth.",
    depth: 25,
  },
  {
    id: 3,
    name: "Clarity",
    description:
      "Through methodical analysis, we cut through complexity to find simple, enduring truths about market behavior.",
    depth: 50,
  },
  {
    id: 4,
    name: "Precision",
    description:
      "Every decision is deliberate. We measure twice, act once, and always with full conviction in our analysis.",
    depth: 75,
  },
  {
    id: 5,
    name: "Endurance",
    description: "Markets test resolve. Our strategies are built for the long journey, designed to weather any storm.",
    depth: 100,
  },
]

export function DepthVirtues() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionTop = rect.top
      const sectionHeight = rect.height

      const progress = Math.max(0, Math.min(1, (windowHeight - sectionTop) / (windowHeight + sectionHeight)))
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative py-32 lg:py-48 overflow-hidden"
      style={{
        background: `linear-gradient(180deg, 
          var(--color-pearl) 0%, 
          rgba(168, 216, 230, ${scrollProgress * 0.15}) 50%,
          rgba(27, 43, 52, ${scrollProgress * 0.1}) 100%
        )`,
      }}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
            Core Beliefs
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            The 5 Depth Virtues
          </h2>
        </div>

        {/* Virtues Descent */}
        <div className="relative">
          {/* Central descent line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-px">
            <div
              className="w-full bg-gradient-to-b from-[var(--color-aqua)] to-[var(--color-ocean-ink)]/50"
              style={{
                height: `${scrollProgress * 100}%`,
                transition: "height 0.1s ease-out",
              }}
            />
          </div>

          {/* Virtues */}
          <div className="space-y-24">
            {virtues.map((virtue, index) => {
              const isVisible = scrollProgress > (index / virtues.length) * 0.8
              const bgDarkness = virtue.depth / 100

              return (
                <div key={virtue.id} className={`relative flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
                  {/* Virtue card */}
                  <div
                    className={`relative w-full md:w-[45%] p-8 md:p-10 rounded-2xl transition-all duration-1000 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                    }`}
                    style={{
                      backgroundColor: `rgba(245, 247, 250, ${1 - bgDarkness * 0.3})`,
                      borderColor: `rgba(168, 216, 230, ${0.3 + bgDarkness * 0.3})`,
                      boxShadow: isVisible ? `0 20px 60px rgba(27, 43, 52, ${bgDarkness * 0.1})` : "none",
                      border: "1px solid",
                    }}
                  >
                    {/* Depth indicator */}
                    <div
                      className={`absolute top-1/2 -translate-y-1/2 ${
                        index % 2 === 0 ? "-right-16 md:-right-24" : "-left-16 md:-left-24"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-px bg-[var(--color-aqua)]/50" />
                        <span className="text-xs font-light text-[var(--color-ocean-ink)]/40">-{virtue.depth}m</span>
                      </div>
                    </div>

                    {/* Number */}
                    <span
                      className="text-7xl font-extralight leading-none mb-6 block"
                      style={{
                        color: `rgba(168, 216, 230, ${0.2 + bgDarkness * 0.2})`,
                      }}
                    >
                      {String(virtue.id).padStart(2, "0")}
                    </span>

                    {/* Title */}
                    <h3
                      className="text-2xl md:text-3xl font-light mb-4 tracking-tight"
                      style={{
                        color: `rgba(27, 43, 52, ${0.9 - bgDarkness * 0.1})`,
                      }}
                    >
                      {virtue.name}
                    </h3>

                    {/* Description */}
                    <p
                      className="font-light leading-relaxed"
                      style={{
                        color: `rgba(27, 43, 52, ${0.6 - bgDarkness * 0.1})`,
                      }}
                    >
                      {virtue.description}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                      isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: `rgba(214, 168, 108, ${0.6 + bgDarkness * 0.4})`,
                      }}
                    >
                      {isVisible && (
                        <div className="absolute inset-0 rounded-full border border-[var(--color-coral-gold)] animate-ripple" />
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
