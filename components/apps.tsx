"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Split from "./split"
import Stop from "./stop"
import { APPS, APPS_SITE, type App } from "@/lib/apps"
import { isCalm, whenBoarded } from "@/lib/boarding"

// The installable apps, as a strip that scrolls sideways while the section is pinned.
// On narrow screens it becomes a swipeable row instead of a pin.
export default function Apps() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    let mm: gsap.MatchMedia | null = null
    const stop = whenBoarded(() => {
      if (isCalm()) return
      mm = setup()
    })
    return () => {
      stop()
      mm?.revert()
    }
  }, [])

  // On the calm ride the strip stays a native sideways scroller (see .apps in globals.css).
  function setup() {
    gsap.registerPlugin(ScrollTrigger)
    const el = section.current!
    const mm = gsap.matchMedia()

    mm.add("(min-width: 900px)", () => {
      const track = el.querySelector<HTMLElement>(".apps-track")!
      const bar = el.querySelector<HTMLElement>(".apps-progress i")
      const count = el.querySelector<HTMLElement>(".apps-count b")
      const cards = gsap.utils.toArray<HTMLElement>(".app-card", el)
      const distance = () => track.scrollWidth - window.innerWidth

      const strip = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el.querySelector(".apps-pin"),
          pin: true,
          start: "top top",
          end: () => "+=" + distance(),
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar) gsap.set(bar, { scaleX: self.progress })
            if (count) {
              const n = Math.min(APPS.length, Math.max(1, Math.round(self.progress * (APPS.length + 0.6) + 0.2)))
              count.textContent = String(n).padStart(2, "0")
            }
          },
        },
      })

      cards.forEach((card) => {
        const pass = { trigger: card, containerAnimation: strip, start: "left right", end: "right left", scrub: true }
        const enter = { trigger: card, containerAnimation: strip, start: "left 75%", toggleActions: "play none none reverse" }
        const [a, b] = card.querySelectorAll<HTMLElement>(".dev")
        if (card.classList.contains("is-android")) {
          if (a) gsap.fromTo(a, { y: 160, rotate: -16 }, { y: -50, rotate: -5, ease: "none", scrollTrigger: pass })
          if (b) gsap.fromTo(b, { y: -60, rotate: 18 }, { y: 90, rotate: 7, ease: "none", scrollTrigger: pass })
        } else {
          if (a) gsap.fromTo(a, { xPercent: 18, rotate: 3 }, { xPercent: -10, rotate: -2, ease: "none", scrollTrigger: pass })
          if (b) gsap.fromTo(b, { xPercent: 60, y: 60, rotate: 10 }, { xPercent: -30, y: -30, rotate: -4, ease: "none", scrollTrigger: pass })
        }
        gsap.fromTo(
          card.querySelectorAll(".app-name .ch"),
          { yPercent: 120, rotate: () => gsap.utils.random(-25, 25) },
          { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.04, ease: "back.out(1.8)", scrollTrigger: enter },
        )
        gsap.fromTo(
          card.querySelectorAll(".app-info > :not(.app-name)"),
          { y: 30, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.05, ease: "power3.out", scrollTrigger: enter },
        )
        gsap.fromTo(card, { rotate: 4, scale: 0.9 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { ...pass, end: "left 35%" } })
      })

      // Intro title leans into the scroll.
      gsap.to(".apps-intro .apps-title", { xPercent: -25, ease: "none", scrollTrigger: { trigger: el.querySelector(".apps-intro"), containerAnimation: strip, start: "left left", end: "right left", scrub: true } })
    })

    mm.add("(max-width: 899px)", () => {
      gsap.utils.toArray<HTMLElement>(".app-card", el).forEach((card) => {
        gsap.fromTo(card.querySelectorAll(".app-name .ch"), { yPercent: 120 }, { yPercent: 0, stagger: 0.04, duration: 0.8, ease: "back.out(1.8)", scrollTrigger: { trigger: card, start: "top 80%" } })
      })
    })

    // The deck and fonts above change the page height after load; re-measure the pin.
    requestAnimationFrame(() => ScrollTrigger.refresh())
    return mm
  }

  const android = APPS.filter((a) => a.platform === "android").length
  const windows = APPS.length - android

  return (
    <section id="apps" className="apps" ref={section} aria-labelledby="apps-title" data-stop="Apps">
      <div className="apps-pin">
        <div className="apps-track">
          <div className="apps-intro">
            <Stop n="03" name="Apps you can install today" />
            <Split as="h2" id="apps-title" className="display apps-title" text="Install / them" lines />
            <p className="apps-lede">
              Seven apps I designed, built, tested and packaged myself: {android} for Android phones and {windows} for
              Windows. Each one has a page with screenshots and a download button.
            </p>
            <div className="apps-split">
              <span><b className="display">{android}</b> Android</span>
              <span><b className="display">{windows}</b> Windows</span>
            </div>
            <p className="apps-hint" aria-hidden="true">Keep scrolling <span>→</span></p>
          </div>

          {APPS.map((a, i) => <Card key={a.id} app={a} i={i} />)}

          <div className="app-end">
            <p className="app-end-k">Next up</p>
            <p className="display app-end-t">Focusly, Memoir &amp; Launchpad</p>
            <p className="app-end-s">Three more desktop apps on the way: a focus timer, a notes app with a knowledge graph, and a keyboard launcher.</p>
            <a className="btn btn-ink" href={APPS_SITE} target="_blank" rel="noreferrer">See every app</a>
          </div>
        </div>

        <div className="apps-hud" aria-hidden="true">
          <p className="apps-count"><b>01</b> / {String(APPS.length).padStart(2, "0")}</p>
          <div className="apps-progress"><i /></div>
        </div>
      </div>
    </section>
  )
}

function Card({ app: a, i }: { app: App; i: number }) {
  const android = a.platform === "android"
  return (
    <article className={`app-card tone-${a.tone} is-${a.platform}`} aria-labelledby={`app-${a.id}`}>
      <div className="app-info">
        <div className="app-top">
          <img className="app-icon" src={`/apps/${a.id}-icon.webp`} alt="" width={56} height={56} loading="lazy" />
          <span className="app-plat">{android ? "Android · APK" : "Windows · installer"}</span>
          <span className="app-num display">{String(i + 1).padStart(2, "0")}</span>
        </div>
        <Split as="h3" id={`app-${a.id}`} className="display app-name" text={a.name} />
        <p className="app-tag">{a.tagline}</p>
        <p className="app-sum">{a.summary}</p>
        <ul className="app-points">{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="feature-stack">{a.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        <div className="app-links">
          <a className="btn btn-ink" href={a.page} target="_blank" rel="noreferrer" data-cursor="Get it">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12M6 11l6 6 6-6M5 21h14" /></svg>
            {android ? "Download the APK" : "Download for Windows"}
          </a>
          <a className="text-link" href={a.code} target="_blank" rel="noreferrer">View the code</a>
        </div>
      </div>

      <a className="app-stage" href={a.page} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" data-cursor="Open">
        {android ? (
          <>
            <span className="dev phone"><img src={a.shots[0]} alt="" loading="lazy" width={390} height={844} /></span>
            <span className="dev phone"><img src={a.shots[1]} alt="" loading="lazy" width={390} height={844} /></span>
          </>
        ) : (
          <>
            <span className="dev win">
              <span className="win-bar"><i /><i /><i /><em>{a.name.toLowerCase()}</em></span>
              <img src={a.shots[0]} alt="" loading="lazy" width={1600} height={1000} />
            </span>
            <span className="dev win win-2">
              <span className="win-bar"><i /><i /><i /></span>
              <img src={a.shots[1]} alt="" loading="lazy" width={1600} height={1000} />
            </span>
          </>
        )}
      </a>
    </article>
  )
}
