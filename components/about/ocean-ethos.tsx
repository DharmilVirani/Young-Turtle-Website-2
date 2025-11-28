"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const ethos = [
  {
    id: 1,
    title: "Patience",
    description:
      "We understand that meaningful discoveries require time. Like the turtle's unhurried journey across oceans, our research unfolds at the pace of genuine understanding.",
    image: "/sea-turtle-floating-peacefully-near-ocean-surface-.jpg",
  },
  {
    id: 2,
    title: "Clarity",
    description:
      "Through the noise of market chaos, we seek the clear signal. Like light rays cutting through water, truth becomes visible when you look deep enough.",
    image: "/light-rays-streaming-through-clear-blue-ocean-wate.jpg",
  },
  {
    id: 3,
    title: "Precision",
    description:
      "Every decision is deliberate. The turtle's eye focuses with remarkable accuracy — we apply the same precision to every model, every signal, every insight.",
    image: "/close-up-of-sea-turtle-eye-showing-sharp-focus-and.jpg",
  },
]

function EthosCard({
  title,
  description,
  image,
  index,
}: {
  title: string
  description: string
  image: string
  index: number
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.3 })

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        index % 2 === 1 ? "lg:flex-row-reverse" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`relative aspect-[4/3] rounded-2xl overflow-hidden transition-all duration-1000 ${
          isVisible
            ? "opacity-100 translate-x-0"
            : `opacity-0 ${index % 2 === 0 ? "-translate-x-12" : "translate-x-12"}`
        } ${index % 2 === 1 ? "lg:order-2" : ""}`}
      >
        <img src={image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ocean-ink)]/10 to-transparent" />
      </div>

      {/* Content */}
      <div
        className={`transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${index % 2 === 1 ? "lg:order-1" : ""}`}
      >
        <div className="flex items-center gap-4 mb-6">
          <span className="text-6xl font-extralight text-[var(--color-aqua)]/40">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="h-px flex-1 bg-[var(--color-mist)]" />
        </div>

        <h3 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] mb-6">{title}</h3>

        <p className="text-[var(--color-ocean-ink)]/60 font-light leading-relaxed text-lg">{description}</p>
      </div>
    </div>
  )
}

export function OceanEthos() {
  return (
    <section className="py-24 lg:py-40 bg-[var(--color-pearl)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-24">
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
            Three Layers
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">Ocean Ethos</h2>
        </div>

        {/* Ethos Cards */}
        <div className="space-y-32 lg:space-y-48">
          {ethos.map((item, index) => (
            <EthosCard key={item.id} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
