"use client"

import { useEffect, useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const chartData = [
  { month: "Jan", value: 42 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 35 },
  { month: "Apr", value: 78 },
  { month: "May", value: 62 },
  { month: "Jun", value: 91 },
  { month: "Jul", value: 73 },
  { month: "Aug", value: 85 },
]

export function AnimatedCharts() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 })
  const [animatedData, setAnimatedData] = useState(chartData.map((d) => ({ ...d, animated: 0 })))

  useEffect(() => {
    if (!isVisible) return

    chartData.forEach((_, index) => {
      setTimeout(() => {
        setAnimatedData((prev) => prev.map((d, i) => (i === index ? { ...d, animated: d.value } : d)))
      }, index * 150)
    })
  }, [isVisible])

  const maxValue = Math.max(...chartData.map((d) => d.value))

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[var(--color-pearl)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-ocean-ink)]/40 uppercase mb-4">
            Performance
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Signal Strength
          </h2>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Bar Chart */}
          <div className="p-8 rounded-2xl border border-[var(--color-mist)] bg-[var(--color-pearl)]">
            <h3 className="text-lg font-light text-[var(--color-ocean-ink)] mb-8">Monthly Signal Accuracy</h3>

            <div className="flex items-end gap-3 h-48">
              {animatedData.map((d, index) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative flex-1 flex items-end">
                    <div
                      className="w-full rounded-t transition-all duration-1000 ease-out"
                      style={{
                        height: `${(d.animated / maxValue) * 100}%`,
                        backgroundColor: `rgba(168, 216, 230, ${0.4 + (d.animated / maxValue) * 0.6})`,
                        transitionDelay: `${index * 100}ms`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-light text-[var(--color-ocean-ink)]/40">{d.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wave Line Chart */}
          <div className="p-8 rounded-2xl border border-[var(--color-mist)] bg-[var(--color-pearl)]">
            <h3 className="text-lg font-light text-[var(--color-ocean-ink)] mb-8">Model Confidence Trend</h3>

            <div className="h-48 relative">
              <svg viewBox="0 0 300 150" className="w-full h-full" preserveAspectRatio="none">
                {/* Grid lines */}
                {[0, 1, 2, 3].map((i) => (
                  <line key={i} x1="0" y1={i * 50} x2="300" y2={i * 50} stroke="var(--color-mist)" strokeWidth="1" />
                ))}

                {/* Wave path */}
                <path
                  d={`M0,${150 - (animatedData[0]?.animated / maxValue) * 120} ${animatedData.map((d, i) => `L${(i / (animatedData.length - 1)) * 300},${150 - (d.animated / maxValue) * 120}`).join(" ")}`}
                  fill="none"
                  stroke="var(--color-aqua)"
                  strokeWidth="2"
                  className="transition-all duration-1000"
                  style={{
                    strokeDasharray: isVisible ? 1000 : 0,
                    strokeDashoffset: isVisible ? 0 : 1000,
                  }}
                />

                {/* Area fill */}
                <path
                  d={`M0,150 L0,${150 - (animatedData[0]?.animated / maxValue) * 120} ${animatedData.map((d, i) => `L${(i / (animatedData.length - 1)) * 300},${150 - (d.animated / maxValue) * 120}`).join(" ")} L300,150 Z`}
                  fill="var(--color-aqua)"
                  fillOpacity="0.1"
                  className="transition-all duration-1000"
                />

                {/* Data points */}
                {animatedData.map((d, i) => (
                  <circle
                    key={i}
                    cx={(i / (animatedData.length - 1)) * 300}
                    cy={150 - (d.animated / maxValue) * 120}
                    r="4"
                    fill="var(--color-coral-gold)"
                    className="transition-all duration-500"
                    style={{ transitionDelay: `${i * 100 + 500}ms` }}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
