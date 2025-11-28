"use client"

import { useState } from "react"

interface UseCounterOptions {
  end: number
  duration?: number
  start?: number
  delay?: number
}

export function useCounter({ end, duration = 2000, start = 0, delay = 0 }: UseCounterOptions) {
  const [count, setCount] = useState(start)
  const [isAnimating, setIsAnimating] = useState(false)

  const startAnimation = () => {
    if (isAnimating) return
    setIsAnimating(true)

    setTimeout(() => {
      const startTime = Date.now()
      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        setCount(Math.floor(start + (end - start) * easeOutQuart))

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }, delay)
  }

  return { count, startAnimation, isAnimating }
}
