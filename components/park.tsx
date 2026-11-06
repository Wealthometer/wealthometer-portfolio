"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"
import { BUILDS } from "./builds"
import { FEATURES } from "./work"
import { APPS } from "@/lib/apps"
import { isCalm, whenBoarded } from "@/lib/boarding"

type Tile = { src: string; alt: string; name: string; href: string; x: number; y: number; w: number; r: number; tall?: boolean }

// Idumota bus park: every screenshot I have, scattered on a big plane you drag around
// (after Zachary Allott and Griflan Labs). Hover shows the project; click opens it.
export default function Park() {
  const view = useRef<HTMLDivElement>(null)
  const plane = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<string | null>(null)

  const tiles = useMemo<Tile[]>(() => {
    const items: Omit<Tile, "x" | "y" | "w" | "r">[] = [
      ...BUILDS.map((b) => ({ src: b.shots[0].src, alt: b.shots[0].alt, name: b.name, href: b.live ?? b.code })),
      ...FEATURES.map((f) => ({ src: f.shot, alt: f.shotAlt, name: f.title.split(",")[0], href: f.live ?? f.code ?? "#work" })),
      ...APPS.flatMap((a) => [
        { src: a.shots[0], alt: a.shotAlt[0], name: a.name, href: a.page, tall: a.platform === "android" },
        { src: a.shots[1], alt: a.shotAlt[1], name: a.name, href: a.page, tall: a.platform === "android" },
      ]),
    ]
    // Deterministic scatter on a 3 x N grid of cells with jitter, so it looks loose but never piles up.
    let seed = 11
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const cols = 9
    return items.map((it, i) => {
      const c = i % cols
      const row = Math.floor(i / cols)
      const w = it.tall ? 3.4 + rnd() * 1.2 : 6 + rnd() * 3.5
      return { ...it, w, x: 1 + c * 11 + rnd() * 3, y: 4 + row * 31 + (c % 2) * 9 + rnd() * 6, r: (rnd() - 0.5) * 8 }
    })
  }, [])

  useEffect(() => {
    const v = view.current!
    const p = plane.current!
    const maxX = () => Math.max(0, p.offsetWidth - v.offsetWidth)
    const maxY = () => Math.max(0, p.offsetHeight - v.offsetHeight)
    const pos = { x: -maxX() * 0.3, y: -maxY() * 0.25 }
    gsap.set(p, { x: pos.x, y: pos.y })
    const toX = gsap.quickTo(p, "x", { duration: 0.9, ease: "power3.out" })
    const toY = gsap.quickTo(p, "y", { duration: 0.9, ease: "power3.out" })
    const clamp = () => {
      pos.x = gsap.utils.clamp(-maxX(), 0, pos.x)
      pos.y = gsap.utils.clamp(-maxY(), 0, pos.y)
      toX(pos.x)
      toY(pos.y)
    }

    let drag: { x: number; y: number; px: number; py: number; moved: number } | null = null
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: 0 }
      v.classList.add("is-dragging")
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      drag.moved = Math.max(drag.moved, Math.hypot(dx, dy))
      pos.x = drag.px + dx * 1.4
      pos.y = drag.py + (e.pointerType === "touch" ? 0 : dy * 1.4)
      clamp()
    }
    const up = () => {
      v.classList.remove("is-dragging")
      v.dataset.dragged = drag && drag.moved > 6 ? "1" : ""
      drag = null
    }
    v.addEventListener("pointerdown", down)
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerup", up)

    // A slow idle drift, so the park looks alive before anyone touches it.
    let tween: gsap.core.Tween | null = null
    const stop = whenBoarded(() => {
      if (isCalm()) return
      tween = gsap.to(pos, {
        x: () => -maxX() * 0.7,
        duration: 40,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        onUpdate: () => {
          if (!drag) {
            toX(pos.x)
          }
        },
      })
      v.addEventListener("pointerdown", () => tween?.pause(), { once: true })
    })

    return () => {
      stop()
      tween?.kill()
      v.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
    }
  }, [])

  return (
    <div className="park">
      <div className="park-head">
        <p className="park-k"><span className="display">Idumota</span> bus park · {tiles.length} screenshots</p>
        <p className="park-hint" aria-hidden="true">{hover ?? "Drag to look around"}</p>
      </div>
      <div className="park-view" ref={view} data-cursor="Drag">
        <div className="park-plane" ref={plane}>
          {tiles.map((t, i) => (
            <a
              key={t.src + i}
              className={`park-tile${t.tall ? " is-tall" : ""}`}
              href={t.href}
              target={t.href.startsWith("#") ? undefined : "_blank"}
              rel="noreferrer"
              draggable={false}
              style={{ left: `${t.x}%`, top: `${t.y}%`, width: `${t.w}%`, rotate: `${t.r}deg` }}
              onPointerEnter={() => setHover(t.name)}
              onPointerLeave={() => setHover(null)}
              onClick={(e) => {
                if (view.current?.dataset.dragged) e.preventDefault()
              }}
            >
              <img src={t.src} alt={t.alt} loading="lazy" draggable={false} />
              <span className="park-label">{t.name} ↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
