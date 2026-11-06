"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { setSound } from "@/lib/sound"
import { board as boardNow, deviceWantsCalm, setCalm, storedMotion } from "@/lib/boarding"

// A short curtain while fonts load: a counter runs to 100, then the visitor boards
// with or without sound. If their device asks for reduced motion, a "Calm ride" switch
// appears, already on. The stripes flash, the ink columns lift one after another and
// the hero plays in (or, on the calm ride, the curtain simply goes).
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const done = () => boardNow()
    const stored = storedMotion()
    if (!el || stored === "calm") {
      setCalm(true)
      if (el) el.style.display = "none"
      done()
      return
    }
    let calm = stored !== "full" && deviceWantsCalm()
    const calmBtn = el.querySelector<HTMLButtonElement>(".pre-calm")
    if (calmBtn) {
      calmBtn.hidden = !deviceWantsCalm()
      const paint = () => {
        calmBtn.setAttribute("aria-pressed", String(calm))
        calmBtn.querySelector("b")!.textContent = calm ? "on" : "off"
      }
      paint()
      calmBtn.onclick = () => {
        calm = !calm
        paint()
      }
    }

    const num = el.querySelector<HTMLElement>(".pre-num")!
    const count = { v: 0 }
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
    let finished = false

    const tl = gsap.timeline({ paused: true })
    tl.to(count, {
      v: 100,
      duration: 1.5,
      ease: "power2.inOut",
      onUpdate: () => (num.textContent = String(Math.round(count.v))),
    })
      .fromTo(el.querySelectorAll(".pre-word .ch"), { yPercent: 120 }, { yPercent: 0, duration: 0.7, stagger: 0.05, ease: "back.out(2)" }, 0.1)
      .fromTo(el.querySelector(".pre-bar i"), { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
      .addLabel("gate")
      .fromTo(el.querySelectorAll(".pre-gate > *"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: "back.out(2)" })
      .addLabel("out")
      .to(el.querySelectorAll(".pre-word .ch, .pre-num, .pre-meta, .pre-bar, .pre-gate"), { yPercent: -140, autoAlpha: 0, duration: 0.5, stagger: 0.02, ease: "power3.in" }, "out")
      .fromTo(el.querySelector(".pre-stripe"), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "expo.inOut" }, "out+=0.15")
      .to(el.querySelector(".pre-stripe"), { scaleY: 0, duration: 0.35, ease: "power3.in" }, "out+=0.65")
      .to(el.querySelectorAll(".pre-col"), { yPercent: -101, duration: 0.85, stagger: 0.07, ease: "expo.inOut" }, "out+=0.6")
      .call(() => {
        if (finished) return
        finished = true
        done()
      }, [], "out+=0.95")
      .set(el, { display: "none" })

    // Count up, wait for fonts (at most 2.5 s) so the hero never plays in a fallback font,
    // then show the gate and wait for a choice.
    const board = (withSound: boolean) => {
      setSound(withSound)
      el.querySelectorAll("button").forEach((b) => (b.disabled = true))
      setCalm(calm)
      if (calm) {
        tl.kill()
        el.style.display = "none"
        done()
        return
      }
      tl.play("out")
    }
    const buttons = Array.from(el.querySelectorAll<HTMLButtonElement>(".pre-gate button[data-sound]"))
    const handlers = buttons.map((b) => {
      const h = () => board(b.dataset.sound === "1")
      b.addEventListener("click", h)
      return () => b.removeEventListener("click", h)
    })
    tl.tweenTo("gate").then(() =>
      Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))]).then(() =>
        tl.tweenTo("out").then(() => buttons[1]?.focus({ preventScroll: true })),
      ),
    )
    return () => {
      handlers.forEach((h) => h())
      tl.kill()
    }
  }, [])

  return (
    <div className="pre" ref={ref}>
      <div className="pre-cols">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className="pre-col" />)}
      </div>
      <span className="pre-stripe" />
      <p className="pre-meta" aria-hidden="true">Boarding the danfo · Lagos, Nigeria</p>
      <p className="pre-word display" aria-hidden="true">
        {Array.from("Wealthometer").map((c, i) => (
          <span key={i} className="sw"><span className="ch">{c}</span></span>
        ))}
      </p>
      <div className="pre-bar" aria-hidden="true"><i /></div>
      <div className="pre-gate">
        <button type="button" className="btn btn-yellow" data-sound="1">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Board with sound
        </button>
        <button type="button" className="btn pre-quiet" data-sound="0">Board quietly</button>
        <button type="button" className="pre-calm" aria-pressed="false" hidden>
          <span className="pre-calm-switch" aria-hidden="true" />
          Calm ride (less motion): <b>off</b>
        </button>
      </div>
      <p className="pre-num display" aria-hidden="true">0</p>
    </div>
  )
}
