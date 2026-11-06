"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import LagosTime from "./lagos-time"
import { bell, onSound, setSound, soundOn } from "@/lib/sound"

const STOPS = [
  { href: "#top", label: "Home" },
  { href: "#ometer", label: "Ometer" },
  { href: "#builds", label: "Shipped" },
  { href: "#apps", label: "Apps" },
  { href: "#experience", label: "The road" },
  { href: "#work", label: "Work" },
  { href: "#systems", label: "Systems" },
  { href: "#archive", label: "Everything else" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const SOCIALS = [
  { href: "https://github.com/Wealthometer", label: "GitHub" },
  { href: "https://www.linkedin.com/in/wealth-hajoh-a5a61433a/", label: "LinkedIn" },
  { href: "https://x.com/wealthometer_10", label: "X" },
]

// The fixed HUD around the page: mark, hire button and menu up top; Lagos time and the
// current stop on the route along the bottom. The menu opens as a circle from its button.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const [stop, setStop] = useState(0)
  const [label, setLabel] = useState("Home")
  const [sound, setSoundState] = useState(false)
  const [announce, setAnnounce] = useState<{ id: number; n: number; name: string } | null>(null)
  const lastStop = useRef(0)

  useEffect(() => {
    setSoundState(soundOn())
    return onSound(setSoundState)
  }, [])

  // "Next stop!" when you scroll forward into a new section.
  useEffect(() => {
    if (stop === lastStop.current + 1 && stop > 0) {
      setAnnounce({ id: Date.now(), n: stop, name: label })
      bell()
    }
    lastStop.current = stop
  }, [stop, label])

  useEffect(() => {
    if (!announce) return
    const t = setTimeout(() => setAnnounce(null), 1700)
    return () => clearTimeout(t)
  }, [announce])
  const [progress, setProgress] = useState(0)
  const button = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          setStop(Math.max(0, els.indexOf(el)))
          setLabel(el.dataset.stop ?? "")
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? scrollY / max : 0)
    }
    onScroll()
    addEventListener("scroll", onScroll, { passive: true })
    return () => {
      io.disconnect()
      removeEventListener("scroll", onScroll)
    }
  }, [])

  useEffect(() => {
    const lenis = window.__lenis
    if (open) {
      lenis?.stop()
      setTimeout(() => first.current?.focus(), 350)
    } else {
      lenis?.start()
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false)
        button.current?.focus()
      }
    }
    addEventListener("keydown", key)
    return () => removeEventListener("keydown", key)
  }, [open])


  return (
    <>
      <a href="#top" className="hud-mark" aria-label="Wealth Hajoh, back to top">
        <span className="display">WH</span>
        <small>Wealth Hajoh<br />Lagos, Nigeria</small>
      </a>

      <div className="hud-right">
        <button type="button" className={`hud-sound${sound ? " is-on" : ""}`} aria-pressed={sound} onClick={() => setSound(!sound)}>
          <span className="hud-eq" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="sr-only">Sound</span>
          <span aria-hidden="true">{sound ? "On" : "Off"}</span>
        </button>
        <a href="#contact" className="btn btn-ink hud-hire">Hire me</a>
        <button
          ref={button}
          type="button"
          className={`hud-burger${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <i /><i />
        </button>
      </div>

      <p className="hud-time" aria-hidden="true">Lagos <LagosTime /> WAT</p>
      <p className="hud-stop" aria-hidden="true">
        <span className="hud-stop-n">Stop {String(stop).padStart(2, "0")}</span>
        <span className="hud-stop-name" key={label}>{label}</span>
        <span className="hud-bar"><i style={{ transform: `scaleX(${progress})` }} /></span>
      </p>

      <nav className="route" aria-label="Route map">
        <span className="route-line" aria-hidden="true"><i style={{ transform: `scaleY(${progress})` }} /></span>
        <span className="route-bus" aria-hidden="true" style={{ top: `${progress * 100}%` }}>
          <svg viewBox="0 0 34 64" width="20" height="38"><rect x="2" y="2" width="30" height="60" rx="9" fill="#ffc72c" stroke="#1b1847" strokeWidth="4" /><rect x="14" y="8" width="6" height="40" rx="3" fill="#1b1847" /><path d="M6 50h22l-2 8H8z" fill="#1b1847" /></svg>
        </span>
        <ol>
          {STOPS.map((s, i) => (
            <li key={s.href} style={{ top: `${(i / (STOPS.length - 1)) * 100}%` }}>
              <a href={s.href} className={i <= stop ? "is-past" : undefined} aria-current={i === stop ? "location" : undefined}>
                <span className="route-dot" aria-hidden="true" />
                <span className="route-label">{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <AnimatePresence>
        {announce && (
          <motion.div
            key={announce.id}
            className="announce"
            aria-hidden="true"
            initial={{ x: "110vw", rotate: 6 }}
            animate={{ x: 0, rotate: -2 }}
            exit={{ x: "-110vw", rotate: -8 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            <span className="announce-k">Next stop · {String(announce.n).padStart(2, "0")}</span>
            <span className="announce-name display">{announce.name}!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            aria-label="Main"
            initial={{ clipPath: "circle(0% at calc(100% - 3.4rem) 3.4rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3.4rem) 3.4rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3.4rem) 3.4rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-inner">
              <ol className="menu-list">
                {STOPS.map((s, i) => (
                  <motion.li
                    key={s.href}
                    initial={{ y: 60, opacity: 0, rotate: 4 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ delay: 0.15 + i * 0.04, type: "spring", stiffness: 260, damping: 24 }}
                  >
                    <a ref={i === 0 ? first : undefined} href={s.href} className={i === stop ? "is-here" : undefined} onClick={() => { window.__lenis?.start(); setOpen(false) }}>
                      <span className="menu-n">{String(i).padStart(2, "0")}</span>
                      <span className="display">{s.label}</span>
                      {i === stop && <span className="menu-here">you are here</span>}
                    </a>
                  </motion.li>
                ))}
              </ol>
              <motion.div
                className="menu-side"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.45 }}
              >
                <p className="menu-k">Email</p>
                <a className="menu-mail" href="mailto:wealthhajoh87@gmail.com">wealthhajoh87@gmail.com</a>
                <p className="menu-k">Elsewhere</p>
                <p className="menu-socials">
                  {SOCIALS.map((s) => <a key={s.href} className="text-link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
                </p>
                <p className="menu-k">In Lagos</p>
                <p className="menu-time display"><LagosTime seconds /></p>
                <a className="btn btn-yellow" href="/Hajoh_Wealth_CV.pdf" download>Download my CV</a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
