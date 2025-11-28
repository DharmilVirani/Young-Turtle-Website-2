"use client"

import { useState, useRef } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ChevronLeft, ChevronRight } from "lucide-react"

const monthlyHighlights = [
  {
    month: "November 2024",
    title: "Sectoral Rotation Patterns",
    summary: "Identifying momentum shifts across Indian market sectors.",
  },
  {
    month: "October 2024",
    title: "FII Flow Analysis",
    summary: "Understanding foreign institutional investor behavior and its market impact.",
  },
  {
    month: "September 2024",
    title: "Small-Cap Inefficiencies",
    summary: "Exploring alpha opportunities in less-covered market segments.",
  },
  {
    month: "August 2024",
    title: "Event-Driven Signals",
    summary: "Quantifying market reactions to corporate announcements.",
  },
  {
    month: "July 2024",
    title: "Correlation Breakdown",
    summary: "When diversification fails: regime-dependent correlation analysis.",
  },
]

export function MonthlySlider() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })
  const sliderRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return
    const newIndex =
      direction === "left" ? Math.max(0, currentIndex - 1) : Math.min(monthlyHighlights.length - 1, currentIndex + 1)
    setCurrentIndex(newIndex)
  }

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
              Monthly Archive
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
              Ocean Currents
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={currentIndex === 0}
              className="p-3 rounded-full border border-[var(--color-mist)] hover:border-[var(--color-aqua)] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
              aria-label="Previous month"
            >
              <ChevronLeft size={20} className="text-[var(--color-ocean-ink)]" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={currentIndex === monthlyHighlights.length - 1}
              className="p-3 rounded-full border border-[var(--color-mist)] hover:border-[var(--color-aqua)] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
              aria-label="Next month"
            >
              <ChevronRight size={20} className="text-[var(--color-ocean-ink)]" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div ref={sliderRef} className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
            }}
          >
            {monthlyHighlights.map((item, index) => (
              <div
                key={item.month}
                className={`flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] p-8 rounded-2xl border border-[var(--color-mist)] bg-[var(--color-pearl)] transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span className="text-xs font-light text-[var(--color-aqua)] tracking-wide">{item.month}</span>
                <h3 className="text-xl font-light text-[var(--color-ocean-ink)] mt-4 mb-3">{item.title}</h3>
                <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {monthlyHighlights.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1 rounded-full transition-all duration-500 ${
                index === currentIndex
                  ? "w-8 bg-[var(--color-coral-gold)]"
                  : "w-2 bg-[var(--color-mist)] hover:bg-[var(--color-aqua)]"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
