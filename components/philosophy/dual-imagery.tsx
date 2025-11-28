"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function DualImagery() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 })

  return (
    <section ref={ref} className="py-24 lg:py-40 bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Choppy Surface */}
          <div
            className={`relative aspect-[4/3] rounded-2xl overflow-hidden transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <img
              src="/placeholder.svg?key=6dw5z"
              alt="Choppy ocean surface waves"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ocean-ink)]/60 to-transparent" />

            {/* Label */}
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs font-light tracking-[0.2em] text-white/60 uppercase">The Surface</span>
              <h3 className="text-xl md:text-2xl font-light text-white mt-2">Most trade the waves.</h3>
            </div>
          </div>

          {/* Right: Calm Deep */}
          <div
            className={`relative aspect-[4/3] rounded-2xl overflow-hidden transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <img src="/placeholder.svg?key=s8s7y" alt="Calm deep ocean blue" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ocean-ink)]/40 to-transparent" />

            {/* Label */}
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs font-light tracking-[0.2em] text-white/60 uppercase">The Depth</span>
              <h3 className="text-xl md:text-2xl font-light text-white mt-2">We explore the deep.</h3>
            </div>
          </div>
        </div>

        {/* Caption */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-lg font-light text-[var(--color-ocean-ink)]/60 max-w-2xl mx-auto italic">
            "The surface is chaos. True patterns emerge only in the depths, visible to those with the patience to dive."
          </p>
        </div>
      </div>
    </section>
  )
}
