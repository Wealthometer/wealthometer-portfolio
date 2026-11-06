"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { isCalm, whenBoarded } from "@/lib/boarding"

// One place for the page-wide motion: smooth scrolling, the hero intro, letter reveals,
// section entrances, parallax, magnetic buttons, the velocity tickers and the nav.
// Components opt in with class names and data attributes, so most of them stay server
// components. On the calm ride (chosen at the gate), none of this runs and the page is static.

declare global {
  interface Window {
    __motionOk?: boolean
    __lenis?: Lenis
  }
}

const rand = gsap.utils.random

export default function Motion() {
  useEffect(() => {
    window.__motionOk = true
    let cleanup: () => void = () => {}
    const stop = whenBoarded(() => {
      cleanup = init()
    })
    return () => {
      stop()
      cleanup()
    }
  }, [])

  return null
}

// Starts everything once the visitor has boarded, unless they chose the calm ride.
function init(): () => void {
    const root = document.documentElement
    if (isCalm()) {
      root.classList.remove("m")
      return () => {}
    }
    root.classList.add("m")
    gsap.registerPlugin(ScrollTrigger)

    const fine = matchMedia("(pointer: fine)").matches
    const off: (() => void)[] = []
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn as EventListener, { passive: true })
      off.push(() => el.removeEventListener(type, fn as EventListener))
    }

    // ── Smooth scroll ────────────────────────────────────────
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
    window.__lenis = lenis
    lenis.on("scroll", ScrollTrigger.update)
    const raf = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute("href")!
      const el = id === "#top" ? document.body : document.querySelector<HTMLElement>(id)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { duration: 1.4 })
      history.replaceState(null, "", id)
    }
    document.addEventListener("click", onAnchor)
    off.push(() => document.removeEventListener("click", onAnchor))

    const ctx = gsap.context(() => {
      // ── Hero: letters repel from the pointer and jump when touched ──
      const heroChars = gsap.utils.toArray<HTMLElement>(".hero-name .ch")
      const hero = document.querySelector<HTMLElement>(".hero")
      if (hero && fine) {
        const movers = heroChars.map((c) => ({
          c,
          x: gsap.quickTo(c, "x", { duration: 0.6, ease: "power3.out" }),
          y: gsap.quickTo(c, "y", { duration: 0.6, ease: "power3.out" }),
        }))
        on(hero, "pointermove", (e) => {
          for (const m of movers) {
            const r = m.c.getBoundingClientRect()
            const dx = r.left + r.width / 2 - e.clientX
            const dy = r.top + r.height / 2 - e.clientY
            const d = Math.hypot(dx, dy)
            const f = Math.max(0, 1 - d / 240)
            m.x((dx / (d || 1)) * f * 26)
            m.y((dy / (d || 1)) * f * 26)
          }
        })
        on(hero, "pointerleave", () => movers.forEach((m) => (m.x(0), m.y(0))))
        heroChars.forEach((c) =>
          on(c, "pointerenter", () => {
            if (gsap.isTweening(c)) return
            gsap.timeline()
              .to(c, { yPercent: -22, rotate: rand(-16, 16), duration: 0.16, ease: "power2.out" })
              .to(c, { yPercent: 0, rotate: 0, duration: 0.9, ease: "elastic.out(1, 0.32)" })
          }),
        )
      }

      // Hero drifts apart as you scroll away from it.
      const heroST = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      gsap.to(".hero-line:first-child", { xPercent: -18, ease: "none", scrollTrigger: heroST })
      gsap.to(".hero-line:last-child", { xPercent: 22, ease: "none", scrollTrigger: heroST })
      gsap.to(".hero-foot", { yPercent: 40, autoAlpha: 0, ease: "none", scrollTrigger: { ...heroST, end: "60% top" } })

      // Spinning sticker: always turning, faster while you scroll.
      const spin = gsap.to(".sticker-ring", { rotation: 360, repeat: -1, duration: 16, ease: "none" })

      // ── Ometer: the editor swings up to meet you, and the four stages light in turn ──
      const ometer = document.querySelector<HTMLElement>(".ometer")
      if (ometer) {
        gsap.fromTo(".ometer .pg-wrap", { scale: 0.78, rotate: -7, yPercent: 14 }, { scale: 1, rotate: 0, yPercent: 0, ease: "none", scrollTrigger: { trigger: ometer, start: "top bottom", end: "top 15%", scrub: true } })
        const steps = gsap.utils.toArray<HTMLElement>(".ometer-step")
        ScrollTrigger.create({
          trigger: ".ometer-steps",
          start: "top 75%",
          end: "bottom 35%",
          onUpdate: (self) => {
            const n = Math.floor(self.progress * steps.length + 0.15)
            steps.forEach((st, i) => st.classList.toggle("is-on", i < n))
          },
        })
      }

      // ── Giant word lines slide against each other ──
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((row) => {
        const dir = Number(row.dataset.line)
        gsap.fromTo(row, { xPercent: dir > 0 ? -22 : 12 }, { xPercent: dir > 0 ? 8 : -24, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.5 } })
      })

      // ── Shipped deck: each card shrinks back as the next one lands on it ──
      const cards = gsap.utils.toArray<HTMLElement>(".deck-card")
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        gsap.to(card.querySelector(".deck-inner"), {
          scale: 0.9 + i * 0.012,
          filter: "brightness(0.72)",
          rotate: i % 2 ? 1.2 : -1.2,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
        })
      })

      // The danfo drives along the seam under the hero.
      gsap.fromTo(
        ".seam-bus",
        { x: -160 },
        { x: () => innerWidth + 40, ease: "none", scrollTrigger: { trigger: ".stripes", start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true } },
      )

      // ── Velocity tickers ─────────────────────────────────────
      const tickers = gsap.utils.toArray<HTMLElement>("[data-ticker]").map((t) => {
        const dir = Number(t.dataset.ticker || 1)
        const track = t.querySelector<HTMLElement>(".ticker-track")!
        const loop = gsap.fromTo(track, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, repeat: -1, duration: Number(t.dataset.speed || 40), ease: "none" })
        loop.totalTime(loop.duration() * 50)
        const skew = gsap.quickTo(t.querySelectorAll(".ticker-set"), "skewX", { duration: 0.4, ease: "power3.out" })
        return { loop, skew }
      })
      let lastDir = 1
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const v = self.getVelocity()
          lastDir = self.direction
          const boost = 1 + Math.min(Math.abs(v) / 350, 7)
          for (const t of tickers) {
            gsap.to(t.loop, { timeScale: lastDir * boost, duration: 0.2, overwrite: true })
            gsap.to(t.loop, { timeScale: lastDir, duration: 1.2, delay: 0.2, ease: "power2.out" })
            t.skew(gsap.utils.clamp(-14, 14, -v / 220))
          }
          gsap.to(spin, { timeScale: lastDir * boost * 1.5, duration: 0.2, overwrite: true })
          gsap.to(spin, { timeScale: lastDir, duration: 1.4, delay: 0.2 })
          if (Math.abs(v) < 30) tickers.forEach((t) => t.skew(0))
        },
        onScrubComplete: () => tickers.forEach((t) => t.skew(0)),
      })
      let settle = 0
      on(window, "scroll", () => {
        clearTimeout(settle)
        settle = window.setTimeout(() => tickers.forEach((t) => t.skew(0)), 120)
      })

      // ── Letter reveals (every <Split> outside the hero) ────────
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        if (el.closest(".hero") || el.closest(".app-card")) return
        gsap.fromTo(
          el.querySelectorAll(".ch"),
          { yPercent: 118, rotate: () => rand(-18, 18) },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1,
            ease: "back.out(1.6)",
            stagger: 0.035,
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
          },
        )
      })

      // ── Fade-and-rise blocks, and staggered lists ─────────────
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } })
      })
      // Phones get content straight away: no staggered fade on long lists.
      if (fine) gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((list) => {
        const kids = Array.from(list.children) as HTMLElement[]
        gsap.set(kids, { y: 40, autoAlpha: 0 })
        ScrollTrigger.batch(kids, {
          start: "top 98%",
          onEnter: (b) => gsap.to(b, { y: 0, autoAlpha: 1, duration: 0.55, ease: "power3.out", stagger: 0.05, overwrite: true }),
        })
      })

      // ── Sections arrive like cards being dealt ────────────────
      gsap.utils.toArray<HTMLElement>(".sec-ink, .sec-paper").forEach((sec) => {
        gsap.fromTo(
          sec,
          { clipPath: "inset(0% 3.5% 0% 3.5% round 64px 64px 0px 0px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "top 20%", scrub: true } },
        )
      })

      // ── Experience: cards swing in from their side of the road ─
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        const left = item.classList.contains("is-left")
        const card = item.querySelector(".tl-card")
        const when = item.querySelector(".tl-when b")
        const st = { trigger: item, start: "top 82%" }
        if (card) gsap.fromTo(card, { x: left ? -110 : 110, rotate: left ? -6 : 6, autoAlpha: 0 }, { x: 0, rotate: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out", scrollTrigger: st })
        if (when) gsap.fromTo(when, { scale: 0.4, rotate: left ? 10 : -10, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1, ease: "back.out(2)", scrollTrigger: st })
      })

      // ── Footer: a danfo drives through the name, and the letters jump as it passes ──
      const road = document.querySelector<HTMLElement>(".foot-road")
      if (road) {
        const bus = road.querySelector<HTMLElement>(".foot-bus")!
        const letters = gsap.utils.toArray<HTMLElement>(".foot-giant .ch", road)
        const lifts = letters.map((c) => gsap.quickTo(c, "y", { duration: 0.35, ease: "power2.out" }))
        gsap.fromTo(bus, { x: () => -bus.offsetWidth }, {
          x: () => road.offsetWidth,
          ease: "none",
          scrollTrigger: { trigger: road, start: "top bottom", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true },
          onUpdate: () => {
            const bx = (gsap.getProperty(bus, "x") as number) + bus.offsetWidth / 2
            letters.forEach((c, i) => {
              const cx = c.offsetLeft + c.offsetWidth / 2
              const d = Math.abs(cx - bx)
              lifts[i](d < 140 ? -(1 - d / 140) * c.offsetHeight * 0.28 : 0)
            })
          },
        })
      }

      // ── Numbers count up ──────────────────────────────────────
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const raw = el.textContent || ""
        const m = raw.match(/\d[\d,]*(\.\d+)?/)
        if (!m) return
        const target = parseFloat(m[0].replace(/,/g, ""))
        const dp = (m[0].split(".")[1] || "").length
        const comma = m[0].includes(",")
        const fmt = (v: number) => {
          const s = v.toFixed(dp)
          return comma ? Number(s).toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp }) : s
        }
        const o = { v: 0 }
        el.textContent = raw.replace(m[0], fmt(0))
        gsap.to(o, { v: target, duration: 2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" }, onUpdate: () => (el.textContent = raw.replace(m[0], fmt(o.v))) })
      })

      // ── Magnetic buttons ──────────────────────────────────────
      if (fine) {
        gsap.utils.toArray<HTMLElement>(".btn, .hud-burger, .copy-btn, [data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.35)" })
          const y = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.35)" })
          const k = Number(el.dataset.magnetic || 0.35)
          on(el, "pointermove", (e) => {
            const r = el.getBoundingClientRect()
            x((e.clientX - r.left - r.width / 2) * k)
            y((e.clientY - r.top - r.height / 2) * k * 1.2)
          })
          on(el, "pointerleave", () => (x(0), y(0)))
        })
      }
    })

    // ── Hero intro, played when the preloader lifts ─────────────
    const intro = () =>
      ctx.add(() => {
        lenis.start()
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .fromTo(
            ".hero-name .ch",
            { yPercent: 130, rotate: () => rand(-30, 30), scale: 1.5, autoAlpha: 0 },
            { yPercent: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1.2, ease: "back.out(1.9)", stagger: 0.05 },
          )
          .fromTo(".hero-stage", { xPercent: -120, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1.6, ease: "expo.out" }, "-=1.2")
          .fromTo(".hero-top > *, .hero-copy > *, .hero-actions > *, .hero-scroll", { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06 }, "-=1.1")
          .fromTo(".hud-mark, .hud-right, .route", { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: "back.out(2)" }, "-=0.9")
      })
    if (window.__introDone) intro()
    else window.addEventListener("intro", intro, { once: true })

    // Fonts change line lengths, and the apps strip measures itself, so re-measure once settled.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener("load", refresh)

    return () => {
      window.removeEventListener("intro", intro)
      window.removeEventListener("load", refresh)
      off.forEach((f) => f())
      ctx.revert()
      gsap.ticker.remove(raf)
      lenis.destroy()
      delete window.__lenis
    }
}
