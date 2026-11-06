"use client"

import type React from "react"

import { useRef, useEffect } from "react"
import styles from "./bleed-button.module.css"

interface BleedButtonProps {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary"
}

export function BleedButton({ href, children, variant = "primary" }: BleedButtonProps) {
  const boxRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const box = boxRef.current
    if (!box) return

    const createParticle = () => {
      const particle = document.createElement("div")
      particle.classList.add(styles.bleedParticle)

      // Ensure particles are behind the content
      particle.style.zIndex = "0"

      // size variation for nicer blob shapes
      const size = 24 + Math.round(Math.random() * 56)
      particle.style.width = size + "px"
      particle.style.height = size + "px"

      const btn = buttonRef.current
      if (btn) {
        const cs = getComputedStyle(btn)
        const bg = cs.backgroundColor
        const border = cs.borderColor
        const color = variant === "secondary" && border ? border : bg || border
        if (color) particle.style.background = color

        // Position particle at a random point on the button border
        const rect = btn.getBoundingClientRect()
        const boxRect = box.getBoundingClientRect()

        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        const angle = Math.random() * 2 * Math.PI
        const borderRadiusOffset = 6
        const radius = Math.max(rect.width, rect.height) / 2 - borderRadiusOffset

        const startX = cx + Math.cos(angle) * radius
        const startY = cy + Math.sin(angle) * radius

        const relX = startX - boxRect.left
        const relY = startY - boxRect.top

        particle.style.left = relX + "px"
        particle.style.top = relY + "px"
        particle.style.transform = "translate(-50%, -50%)"

        // animate outward from the border
        const distance = 120 + Math.random() * 140
        const dx = Math.cos(angle) * distance + "px"
        const dy = Math.sin(angle) * distance + "px"
        particle.style.setProperty("--dx", dx)
        particle.style.setProperty("--dy", dy)
      } else {
        // fallback to center
        particle.style.left = "50%"
        particle.style.top = "50%"
        particle.style.transform = "translate(-50%, -50%)"
        const angle = Math.random() * 2 * Math.PI
        const distance = 150 + Math.random() * 100
        const dx = Math.cos(angle) * distance + "px"
        const dy = Math.sin(angle) * distance + "px"
        particle.style.setProperty("--dx", dx)
        particle.style.setProperty("--dy", dy)
      }

      box.appendChild(particle)
      setTimeout(() => {
        particle.remove()
      }, 2200)
    }

    const intervalId = setInterval(() => {
      for (let i = 0; i < 3; i++) {
        createParticle()
      }
    }, 100)

    return () => clearInterval(intervalId)
  }, [])

  const baseClasses = "relative inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-colors"
  const variantClasses =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-primary text-primary hover:bg-primary/10"

  return (
    <>
      <a href={href} ref={buttonRef} className={`${baseClasses} ${variantClasses} overflow-visible`}>
        <div ref={boxRef} className={`${styles.bleedBox} absolute inset-0`}></div>
        <span className="relative z-10">{children}</span>
      </a>
    </>
  )
}
