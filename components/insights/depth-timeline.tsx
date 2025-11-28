"use client"

import { useRef, useEffect, useState } from "react"

const timelineItems = [
  { year: "2024", title: "Advanced Factor Models", shade: 0 },
  { year: "2023", title: "Machine Learning Integration", shade: 20 },
  { year: "2022", title: "Alternative Data Research", shade: 40 },
  { year: "2021", title: "Volatility Framework", shade: 60 },
  { year: "2020", title: "Market Microstructure Studies", shade: 80 },
  { year: "2019", title: "Foundation Research Papers", shade: 100 },
]

export function DepthTimeline() {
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
    <section ref={containerRef} className="py-24 lg:py-40 bg-[var(--color-pearl)]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            Research Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Depth Timeline
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-pearl)] via-[var(--color-aqua)] to-[var(--color-ocean-ink)]/50 md:-translate-x-px" />

          {/* Items */}
          <div className="space-y-12">
            {timelineItems.map((item, index) => {
              const isVisible = scrollProgress > (index / timelineItems.length) * 0.6
              const bgShade = item.shade / 100

              return (
                <div
                  key={item.year}
                  className={`relative flex items-center gap-8 md:gap-0 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div
                      className={`p-6 rounded-xl transition-all duration-700 ${
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{
                        backgroundColor: `rgba(27, 43, 52, ${bgShade * 0.08})`,
                        border: "1px solid",
                        borderColor: `rgba(168, 216, 230, ${0.3 - bgShade * 0.2})`,
                      }}
                    >
                      <span
                        className="text-2xl font-light"
                        style={{
                          color: `rgba(214, 168, 108, ${0.8 - bgShade * 0.3})`,
                        }}
                      >
                        {item.year}
                      </span>
                      <h3
                        className="text-lg font-light mt-2"
                        style={{
                          color: `rgba(27, 43, 52, ${0.9 - bgShade * 0.2})`,
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex-shrink-0 z-10">
                    <div
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                        isVisible ? "scale-100" : "scale-0"
                      }`}
                      style={{
                        backgroundColor: `rgba(168, 216, 230, ${1 - bgShade * 0.5})`,
                        borderColor: `rgba(168, 216, 230, ${0.8 - bgShade * 0.3})`,
                      }}
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
