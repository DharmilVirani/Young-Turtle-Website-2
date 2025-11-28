"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function OceanMap() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 })

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-[var(--color-pearl)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div
          className={`relative aspect-[21/9] rounded-2xl overflow-hidden border border-[var(--color-mist)] transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Minimal ocean-tone map */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-mist)]/50 to-[var(--color-aqua)]/20">
            {/* Ocean pattern */}
            <svg viewBox="0 0 1000 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
              {/* Subtle wave lines */}
              {[...Array(8)].map((_, i) => (
                <path
                  key={i}
                  d={`M0,${50 + i * 45} Q250,${30 + i * 45 + (i % 2) * 40} 500,${50 + i * 45} T1000,${50 + i * 45}`}
                  fill="none"
                  stroke="var(--color-aqua)"
                  strokeWidth="1"
                  strokeOpacity={0.2 - i * 0.02}
                />
              ))}

              {/* Location marker - Mumbai */}
              <g transform="translate(720, 180)">
                {/* Ripple rings */}
                <circle
                  r="30"
                  fill="none"
                  stroke="var(--color-coral-gold)"
                  strokeWidth="1"
                  strokeOpacity="0.3"
                  className="animate-ripple"
                />
                <circle
                  r="20"
                  fill="none"
                  stroke="var(--color-coral-gold)"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                  className="animate-ripple"
                  style={{ animationDelay: "0.5s" }}
                />
                {/* Center dot */}
                <circle r="6" fill="var(--color-coral-gold)" />
                <circle r="3" fill="var(--color-pearl)" />
              </g>

              {/* Dotted route lines */}
              <path
                d="M100,200 Q400,150 720,180"
                fill="none"
                stroke="var(--color-ocean-ink)"
                strokeWidth="1"
                strokeDasharray="4 6"
                strokeOpacity="0.2"
              />
            </svg>

            {/* Location label */}
            <div className="absolute right-8 bottom-8 md:right-16 md:bottom-12 text-right">
              <span className="text-xs font-light tracking-[0.2em] text-[var(--color-ocean-ink)]/40 uppercase">
                Headquarters
              </span>
              <h3 className="text-xl md:text-2xl font-light text-[var(--color-ocean-ink)] mt-1">Mumbai, India</h3>
              <p className="text-sm font-light text-[var(--color-ocean-ink)]/50 mt-1">BKC Financial District</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
