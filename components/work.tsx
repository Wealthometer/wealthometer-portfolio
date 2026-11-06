"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import Split from "./split"
import Stop from "./stop"

type Feature = {
  title: string
  desc: string
  stack: string[]
  live?: string
  code?: string
  stars?: number
  shot: string
  shotAlt: string
  detail?: string
  detailAlt?: string
  extra?: { label: string; href: string }
}

export const FEATURES: Feature[] = [
  {
    title: "Ometer, my programming language",
    desc: "A dynamically typed language for the web, written from scratch in TypeScript. Source goes through a lexer, a recursive-descent parser and a bytecode compiler, then runs on a stack-based VM with a built-in web framework. The editor at the top of this page runs it.",
    stack: ["TypeScript", "Compiler design", "Bytecode VM"],
    code: "https://github.com/Wealthometer/Ometer",
    extra: { label: "Landing page code", href: "https://github.com/Wealthometer/Ometer-Landing-Page" },
    stars: 7,
    shot: "/work/ometer-hero.webp",
    shotAlt: "Ometer landing page: 'Build the web. Your way.' next to an Ometer code sample for a web server",
    detail: "/work/ometer-stages.webp",
    detailAlt: "Ometer landing page section explaining the four stages: lexer, parser, compiler and VM",
  },
  {
    title: "FlowCSS, my CSS framework",
    desc: "An animation-first CSS framework in one file: 40+ animations, glassmorphism, 3D tilt, scroll reveals and ready-made components, with no build step. Everything in this screenshot is plain HTML using FlowCSS classes only.",
    stack: ["CSS", "JavaScript", "npm"],
    live: "https://www.npmjs.com/package/flowcss-style",
    code: "https://github.com/Flow-css/flowcss",
    shot: "/work/flowcss-showcase.webp",
    shotAlt: "Page built only with FlowCSS classes: gradient headline, glowing buttons, a glass card with avatars and a progress bar, and stat cards",
  },
  {
    title: "Grand Theft Auto VI tribute",
    desc: "A cinematic fan page for GTA VI: the logo opens into a masked hero, trailer footage scrubs with your scroll, and Vice City characters slide in on layered parallax.",
    stack: ["React", "GSAP", "Tailwind"],
    live: "https://gta6-six.netlify.app/",
    code: "https://github.com/Wealthometer/Grand-Theft-VI-page",
    stars: 11,
    shot: "/work/gta-hero.webp",
    shotAlt: "GTA VI tribute hero: Jason and Lucia on a Vice City dock under the Grand Theft Auto logo",
    detail: "/work/gta-night.webp",
    detailAlt: "Neon night scene from further down the GTA VI page",
  },
  {
    title: "MacBook Pro product page",
    desc: "An Apple-style product launch page rebuilt from scratch: glowing hero, video-filled M4 chip reveal and scroll-driven feature sections, matched to the original pixel for pixel.",
    stack: ["React", "GSAP", "Three.js"],
    live: "https://mac-book-web.netlify.app/",
    code: "https://github.com/Wealthometer/MackBook-Landing-Page",
    stars: 3,
    shot: "/work/mac-hero.webp",
    shotAlt: "MacBook Pro page hero reading 'Built for Apple Intelligence' above a glowing laptop",
    detail: "/work/mac-m4.webp",
    detailAlt: "M4 chip section with video playing through the Apple logo and M4 lettering",
  },
  {
    title: "Suburbia skateboards",
    desc: "A loud street-brand storefront with a 3D skateboard you can customise — deck, wheels, trucks — plus hotspot callouts and hand-drawn type.",
    stack: ["Next.js", "Three.js", "TypeScript", "Prismic"],
    live: "https://awward-wealthfolio.netlify.app/",
    code: "https://github.com/Wealthometer/suburbia",
    stars: 1,
    shot: "/work/suburbia-hero.webp",
    shotAlt: "Suburbia hero with oversized 'Escape the cul-de-sac' headline and a 3D skateboard",
  },
]

// An index of front-end work. Hovering a row sweeps it yellow and a screenshot follows
// the cursor; on touch screens the screenshot sits inside the row instead.
export default function Work() {
  const list = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const el = preview.current
    const box = list.current
    if (!el || !box || !matchMedia("(pointer: fine)").matches) return
    const x = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" })
    const y = gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" })
    const r = gsap.quickTo(el, "rotate", { duration: 0.8, ease: "power3.out" })
    let lastX = 0
    const move = (e: PointerEvent) => {
      x(e.clientX)
      y(e.clientY)
      r(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
    }
    box.addEventListener("pointermove", move)
    return () => box.removeEventListener("pointermove", move)
  }, [])

  // Each new screenshot arrives through a liquid ripple that settles flat.
  useEffect(() => {
    const d = document.getElementById("wliquid-map")
    if (!d || active === null) return
    gsap.fromTo(d, { attr: { scale: 90 } }, { attr: { scale: 0 }, duration: 0.9, ease: "power3.out" })
  }, [active])

  useEffect(() => {
    if (!preview.current) return
    gsap.to(preview.current, { scale: active === null ? 0 : 1, autoAlpha: active === null ? 0 : 1, duration: 0.45, ease: active === null ? "power3.in" : "back.out(1.8)" })
  }, [active])

  return (
    <>
    <section id="work" className="sec sec-ink work" aria-labelledby="work-title" data-stop="Work">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Stop n="05" name="Front-end & motion" tone="yellow" />
            <Split as="h2" id="work-title" className="display sec-title" text="Work" />
          </div>
          <p className="sec-intro" data-reveal>
            A language and a CSS framework I designed myself, then front-end builds where motion carries the story:
            scroll-scrubbed video, 3D models you can turn, and pages that feel like the product they sell.
          </p>
        </div>

        <div className="windex" ref={list} onPointerLeave={() => setActive(null)} data-stagger>
          {FEATURES.map((f, i) => (
            <article key={f.title} className={`wrow${active === i ? " is-on" : ""}`} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
              <span className="wrow-fill" aria-hidden="true" />
              <span className="wrow-n display">{String(i + 1).padStart(2, "0")}</span>
              <div className="wrow-main">
                <h3 className="wrow-title">
                  <a href={f.live ?? f.code} target="_blank" rel="noreferrer">{f.title}</a>
                </h3>
                <p className="wrow-desc">{f.desc}</p>
                <img className="wrow-img" src={f.shot} alt={f.shotAlt} width={1600} height={1000} loading="lazy" />
              </div>
              <div className="wrow-side">
                <div className="feature-stack">{f.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                <div className="wrow-links">
                  {f.live && <a className="text-link" href={f.live} target="_blank" rel="noreferrer">{f.live.includes("npmjs.com") ? "npm" : "Site"}</a>}
                  {f.code && <a className="text-link" href={f.code} target="_blank" rel="noreferrer">Code</a>}
                  {f.extra && <a className="text-link" href={f.extra.href} target="_blank" rel="noreferrer">{f.extra.label}</a>}
                  {!!f.stars && <span className="stars">★ {f.stars}</span>}
                </div>
              </div>
              <svg className="wrow-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </article>
          ))}
        </div>
      </div>
    </section>

      <svg className="sr-only" aria-hidden="true" focusable="false">
        <filter id="wliquid">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" />
          <feDisplacementMap id="wliquid-map" in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="wpreview" ref={preview} aria-hidden="true">
        {FEATURES.map((f, i) => (
          <img key={f.shot} src={f.shot} alt="" className={active === i ? "is-on" : ""} width={1600} height={1000} loading="lazy" />
        ))}
      </div>
    </>
  )
}
