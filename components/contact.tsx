"use client"

import { useState } from "react"
import Split from "./split"
import Stop from "./stop"
import RouteSign from "./route-sign"

const EMAIL = "wealthhajoh87@gmail.com"

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" data-stop="Contact">
      <RouteSign from="Oshodi" to="Obalende" note="Last stop · Hire me" />
      <div className="wrap">
        <Stop n="09" name="Last stop" />
        <Split as="h2" id="contact-title" className="display contact-title" text="Let's build / something" lines />
        <p className="contact-lede" data-reveal>
          An API that has to scale, a product site that has to move, or a tool nobody has built yet. Tell me what
          you&apos;re working on.
        </p>
        <p className="contact-badge" data-reveal><i aria-hidden="true" />Open to freelance projects and full-time roles</p>
        <div className="mail-row" data-reveal>
          <a className="mail" href={`mailto:${EMAIL}`} data-magnetic="0.15">{EMAIL}</a>
          <button className="copy-btn" onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <footer className="foot">
          <span>© {new Date().getFullYear()} Wealth Hajoh, Lagos</span>
          <nav aria-label="Elsewhere">
            <a className="text-link" href="https://github.com/Wealthometer" target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-link" href="https://www.linkedin.com/in/wealth-hajoh-a5a61433a/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="text-link" href="https://x.com/wealthometer_10" target="_blank" rel="noreferrer">X</a>
            <a className="text-link" href="https://github.com/Wealthometer/Ometer" target="_blank" rel="noreferrer">Ometer</a>
            <a className="text-link" href="#top">Rewind to the start ↑</a>
          </nav>
        </footer>
      </div>
      <div className="foot-road">
        <Split as="p" className="display foot-giant" text="Wealthometer" />
        <span className="foot-bus" aria-hidden="true">
          <svg viewBox="0 0 64 34" width="120" height="64"><rect x="2" y="2" width="60" height="30" rx="9" fill="#ff6b4a" stroke="#1b1847" strokeWidth="3" /><rect x="8" y="14" width="40" height="6" rx="3" fill="#1b1847" /><path d="M50 6v22l8-2V8z" fill="#1b1847" /><rect x="59" y="7" width="3" height="6" rx="1.5" fill="#fff9e8" /><rect x="59" y="21" width="3" height="6" rx="1.5" fill="#fff9e8" /></svg>
        </span>
      </div>
    </section>
  )
}
