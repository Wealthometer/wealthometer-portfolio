"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { isCalm, whenBoarded } from "@/lib/boarding"

// A coral dot with a trailing ring. It swells over anything clickable, and over
// elements with data-cursor="Label" it becomes a bubble with that label.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let cleanup = () => {}
    const stop = whenBoarded(() => {
      if (!matchMedia("(pointer: fine)").matches || isCalm()) return
      cleanup = start()
    })
    return () => {
      stop()
      cleanup()
    }
  }, [])

  function start() {
    const d = dot.current!
    const r = ring.current!
    const l = label.current!
    document.documentElement.classList.add("has-cursor")
    gsap.set([d, r], { xPercent: -50, yPercent: -50 })

    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" })
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" })
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" })
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" })
    let state = ""
    let shown = false

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true
        gsap.set([d, r], { x: e.clientX, y: e.clientY })
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 })
      }
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)

      const t = e.target as HTMLElement
      const tagged = t.closest<HTMLElement>("[data-cursor]")
      const text = t.closest("textarea, input")
      const link = t.closest("a, button, [role='tab']")
      const next = text ? "text" : tagged ? "label:" + tagged.dataset.cursor : link ? "link" : ""
      if (next === state) return
      state = next
      if (next.startsWith("label:")) {
        l.textContent = next.slice(6)
        gsap.to(r, { width: 96, height: 96, backgroundColor: "#ff6b4a", borderColor: "#ff6b4a", duration: 0.45, ease: "back.out(2)" })
        gsap.to(l, { autoAlpha: 1, scale: 1, duration: 0.3, delay: 0.05 })
        gsap.to(d, { scale: 0, duration: 0.2 })
      } else {
        gsap.to(l, { autoAlpha: 0, scale: 0.6, duration: 0.15 })
        gsap.to(d, { scale: next === "text" ? 0 : 1, duration: 0.2 })
        gsap.to(r, {
          width: next === "link" ? 64 : next === "text" ? 6 : 38,
          height: next === "link" ? 64 : next === "text" ? 28 : 38,
          backgroundColor: next === "link" ? "rgba(255,107,74,.18)" : "rgba(255,107,74,0)",
          borderColor: "#ff6b4a",
          duration: 0.4,
          ease: "back.out(2)",
        })
      }
    }
    const down = () => gsap.to(r, { scale: 0.8, duration: 0.15 })
    const up = () => gsap.to(r, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" })
    const leave = () => {
      shown = false
      gsap.to([d, r], { autoAlpha: 0, duration: 0.2 })
    }

    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerdown", down)
    window.addEventListener("pointerup", up)
    document.documentElement.addEventListener("pointerleave", leave)
    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerdown", down)
      window.removeEventListener("pointerup", up)
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }

  return (
    <>
      <div className="cur-ring" ref={ring} aria-hidden="true">
        <span ref={label} />
      </div>
      <div className="cur-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
