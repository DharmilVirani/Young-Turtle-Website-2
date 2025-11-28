"use client"

import { useEffect } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { useCounter } from "@/hooks/use-counter"

const metrics = [
  { value: 847, suffix: "+", label: "Models Tested" },
  { value: 12, suffix: "", label: "Years of Market Exploration" },
  { value: 2400, suffix: "+", label: "Signals Extracted" },
  { value: 15, suffix: "TB", label: "Data Depth Analyzed" },
]

function MetricCard({
  value,
  suffix,
  label,
  index,
  isVisible,
}: {
  value: number
  suffix: string
  label: string
  index: number
  isVisible: boolean
}) {
  const { count, startAnimation } = useCounter({
    end: value,
    duration: 2500,
    delay: index * 200,
  })

  useEffect(() => {
    if (isVisible) {
      startAnimation()
    }
  }, [isVisible, startAnimation])

  return (
    <div
      className={`relative group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Sonar ripple effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-32 h-32 rounded-full border border-[var(--color-aqua)]/20 animate-sonar opacity-0 group-hover:opacity-100" />
        <div
          className="absolute w-32 h-32 rounded-full border border-[var(--color-aqua)]/10 animate-sonar opacity-0 group-hover:opacity-100"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="relative p-8 text-center">
        <div className="text-4xl md:text-5xl lg:text-6xl font-light text-[var(--color-ocean-ink)] mb-4 tracking-tight">
          {count.toLocaleString()}
          <span className="text-[var(--color-coral-gold)]">{suffix}</span>
        </div>
        <div className="text-sm font-light text-[var(--color-ocean-ink)]/50 tracking-wide">{label}</div>
      </div>
    </div>
  )
}

export function OceanMetricsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 })

  return (
    <section ref={ref} className="relative py-24 lg:py-32 bg-[var(--color-pearl)]">
      {/* Subtle wave pattern background */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="wave-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0,10 Q5,5 10,10 Q15,15 20,10" fill="none" stroke="var(--color-ocean-ink)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#wave-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            Our Depth
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Measured Precision
          </h2>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} {...metric} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
