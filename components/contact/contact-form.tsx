"use client"

import { useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function ContactForm() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 })
  const [focusedField, setFocusedField] = useState<string | null>(null)

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-gradient-to-b from-[var(--color-pearl)] to-[var(--color-mist)]/20">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block text-xs font-light tracking-[0.3em] text-[var(--color-coral-gold)] uppercase mb-4">
            Begin the Conversation
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-[var(--color-ocean-ink)] tracking-tight">
            Send a Message
          </h2>
        </div>

        {/* Form */}
        <form
          className={`space-y-8 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Name Field */}
          <div className="relative">
            <label
              htmlFor="name"
              className={`absolute left-0 transition-all duration-300 text-sm font-light ${
                focusedField === "name"
                  ? "-top-6 text-[var(--color-coral-gold)]"
                  : "top-4 text-[var(--color-ocean-ink)]/40"
              }`}
            >
              Tell us who swims this journey
            </label>
            <input
              id="name"
              type="text"
              className="w-full bg-transparent border-b border-[var(--color-mist)] py-4 text-[var(--color-ocean-ink)] font-light focus:outline-none focus:border-[var(--color-aqua)] transition-colors duration-300"
              onFocus={() => setFocusedField("name")}
              onBlur={(e) => !e.target.value && setFocusedField(null)}
            />
            <div
              className={`absolute bottom-0 left-0 h-px bg-[var(--color-aqua)] transition-all duration-500 ${
                focusedField === "name" ? "w-full" : "w-0"
              }`}
            />
          </div>

          {/* Email Field */}
          <div className="relative">
            <label
              htmlFor="email"
              className={`absolute left-0 transition-all duration-300 text-sm font-light ${
                focusedField === "email"
                  ? "-top-6 text-[var(--color-coral-gold)]"
                  : "top-4 text-[var(--color-ocean-ink)]/40"
              }`}
            >
              Every connection begins with clarity
            </label>
            <input
              id="email"
              type="email"
              className="w-full bg-transparent border-b border-[var(--color-mist)] py-4 text-[var(--color-ocean-ink)] font-light focus:outline-none focus:border-[var(--color-aqua)] transition-colors duration-300"
              onFocus={() => setFocusedField("email")}
              onBlur={(e) => !e.target.value && setFocusedField(null)}
            />
            <div
              className={`absolute bottom-0 left-0 h-px bg-[var(--color-aqua)] transition-all duration-500 ${
                focusedField === "email" ? "w-full" : "w-0"
              }`}
            />
          </div>

          {/* Subject Field */}
          <div className="relative">
            <label
              htmlFor="subject"
              className={`absolute left-0 transition-all duration-300 text-sm font-light ${
                focusedField === "subject"
                  ? "-top-6 text-[var(--color-coral-gold)]"
                  : "top-4 text-[var(--color-ocean-ink)]/40"
              }`}
            >
              What depths shall we explore?
            </label>
            <input
              id="subject"
              type="text"
              className="w-full bg-transparent border-b border-[var(--color-mist)] py-4 text-[var(--color-ocean-ink)] font-light focus:outline-none focus:border-[var(--color-aqua)] transition-colors duration-300"
              onFocus={() => setFocusedField("subject")}
              onBlur={(e) => !e.target.value && setFocusedField(null)}
            />
            <div
              className={`absolute bottom-0 left-0 h-px bg-[var(--color-aqua)] transition-all duration-500 ${
                focusedField === "subject" ? "w-full" : "w-0"
              }`}
            />
          </div>

          {/* Message Field */}
          <div className="relative">
            <label
              htmlFor="message"
              className={`absolute left-0 transition-all duration-300 text-sm font-light ${
                focusedField === "message"
                  ? "-top-6 text-[var(--color-coral-gold)]"
                  : "top-4 text-[var(--color-ocean-ink)]/40"
              }`}
            >
              Write your thoughts into the ocean
            </label>
            <textarea
              id="message"
              rows={4}
              className="w-full bg-transparent border-b border-[var(--color-mist)] py-4 text-[var(--color-ocean-ink)] font-light focus:outline-none focus:border-[var(--color-aqua)] transition-colors duration-300 resize-none"
              onFocus={() => setFocusedField("message")}
              onBlur={(e) => !e.target.value && setFocusedField(null)}
            />
            <div
              className={`absolute bottom-0 left-0 h-px bg-[var(--color-aqua)] transition-all duration-500 ${
                focusedField === "message" ? "w-full" : "w-0"
              }`}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-8">
            <button
              type="submit"
              className="group relative w-full py-4 text-sm font-light tracking-wide text-[var(--color-ocean-ink)] border border-[var(--color-ocean-ink)]/20 rounded-full overflow-hidden transition-all duration-500 hover:border-[var(--color-coral-gold)]"
            >
              <span className="relative z-10">Send Message</span>
              <div className="absolute inset-0 bg-[var(--color-coral-gold)]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
