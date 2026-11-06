"use client"

import { useEffect, useRef, useState } from "react"

interface UseFadeInOnScrollOptions {
  threshold?: number
  rootMargin?: string
}

export function useFadeInOnScroll(options: UseFadeInOnScrollOptions = {}) {
  const { threshold = 0.1, rootMargin = "0px 0px -50px 0px" } = options
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold,
        rootMargin,
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, rootMargin])

  return { ref, isVisible }
}
