"use client"

import { useEffect, useRef } from "react"
import { isCalm, whenBoarded } from "@/lib/boarding"

// The route board danfos hang in the windscreen, dangling on two strings.
// It swings when you scroll past, and you can grab it and fling it (after the
// lanyard badges on uimaven and others). A simple damped pendulum, no library.
export default function RouteSign({ from, to, note }: { from: string; to: string; note: string }) {
  const sign = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sign.current!
    let angle = 0
    let vel = 0
    let raf = 0
    let grab: { x: number; a: number } | null = null
    let lastY = scrollY
    let running = false

    const tick = () => {
      if (!grab) {
        vel += -angle * 0.012 // gravity pulls it back to the middle
        vel *= 0.975 // air
        angle += vel
      }
      el.style.transform = `rotate(${angle}deg)`
      if (grab || Math.abs(angle) > 0.02 || Math.abs(vel) > 0.02) raf = requestAnimationFrame(tick)
      else running = false
    }
    const kick = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }
    const onScroll = () => {
      const dy = scrollY - lastY
      lastY = scrollY
      vel += Math.max(-1.2, Math.min(1.2, dy * 0.02))
      kick()
    }
    const down = (e: PointerEvent) => {
      grab = { x: e.clientX, a: angle }
      el.setPointerCapture(e.pointerId)
      el.classList.add("is-grabbed")
      kick()
    }
    const move = (e: PointerEvent) => {
      if (!grab) return
      const next = Math.max(-55, Math.min(55, grab.a + (e.clientX - grab.x) * 0.35))
      vel = next - angle
      angle = next
    }
    const up = () => {
      grab = null
      el.classList.remove("is-grabbed")
    }

    const stop = whenBoarded(() => {
      if (isCalm()) return
      addEventListener("scroll", onScroll, { passive: true })
      el.addEventListener("pointerdown", down)
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerup", up)
      el.addEventListener("pointercancel", up)
    })
    return () => {
      stop()
      cancelAnimationFrame(raf)
      removeEventListener("scroll", onScroll)
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
    }
  }, [])

  return (
    <div className="rsign-wrap" aria-hidden="true">
      <div className="rsign" ref={sign} data-cursor="Swing it">
        <span className="rsign-strings" />
        <div className="rsign-board">
          <span className="rsign-note">{note}</span>
          <span className="rsign-route display">{from}<em>⇄</em>{to}</span>
        </div>
      </div>
    </div>
  )
}
