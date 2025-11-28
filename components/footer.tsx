"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[var(--color-pearl)] border-t border-[var(--color-mist)]">
      {/* Wave Separator */}
      <div className="relative h-16 overflow-hidden">
        <svg viewBox="0 0 1440 100" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,50 C360,100 720,0 1080,50 C1260,75 1380,25 1440,50 L1440,100 L0,100 Z"
            fill="var(--color-mist)"
            fillOpacity="0.3"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="var(--color-aqua)"
                    strokeWidth="1.5"
                    className="opacity-40"
                  />
                  <path
                    d="M20 8 C12 8 8 14 8 20 C8 26 12 32 20 32 C28 32 32 26 32 20 C32 14 28 8 20 8"
                    fill="none"
                    stroke="var(--color-ocean-ink)"
                    strokeWidth="1.5"
                  />
                  <circle cx="15" cy="18" r="2" fill="var(--color-ocean-ink)" />
                </svg>
              </div>
              <span className="text-lg font-medium tracking-tight text-[var(--color-ocean-ink)]">Young Turtle</span>
            </Link>
            <p className="text-[var(--color-ocean-ink)]/60 font-light text-sm leading-relaxed max-w-sm">
              Stillness leads to clarity. We navigate the depths of Indian markets with patience, precision, and
              unwavering discipline.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium text-[var(--color-ocean-ink)] mb-6 tracking-wide">Navigation</h4>
            <nav className="flex flex-col gap-3">
              {["About", "Research", "Philosophy", "Insights", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="text-sm font-light text-[var(--color-ocean-ink)]/60 hover:text-[var(--color-ocean-ink)] transition-colors duration-300"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium text-[var(--color-ocean-ink)] mb-6 tracking-wide">Connect</h4>
            <div className="flex flex-col gap-3 text-sm font-light text-[var(--color-ocean-ink)]/60">
              <span>research@youngturtle.in</span>
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[var(--color-mist)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-light text-[var(--color-ocean-ink)]/40">
            © {new Date().getFullYear()} Young Turtle. All rights reserved.
          </p>
          <p className="text-xs font-light text-[var(--color-ocean-ink)]/40 italic">Depth reveals value.</p>
        </div>
      </div>
    </footer>
  )
}
