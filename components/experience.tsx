"use client"

import { useEffect, useRef, useState } from "react"
import Split from "./split"
import Stop from "./stop"

type Job = {
  when: string
  year: string
  role: string
  org: string
  project?: string
  now?: boolean
  points: string[]
  stack?: string[]
  metrics?: { v: string; l: string }[]
}

const JOBS: Job[] = [
  {
    when: "2026",
    year: "2026",
    role: "Full-Stack Developer",
    org: "SCM Capital Limited",
    project: "Dangote Refinery IPO subscription platform",
    metrics: [
      { v: "₦1.6bn", l: "in applications processed" },
      { v: "1,500+", l: "investor applications" },
    ],
    points: [
      "Built the platform end to end: online application, payment, then subscription to the NGX.",
      "Issued each applicant a Globus Bank virtual account and confirmed payments in real time over webhooks, replacing manual matching of transfers.",
      "Made NGX submission idempotent, so there are no duplicate subscriptions or duplicate debits of the firm's funding account.",
      "Added Excel bulk upload and top-up flows, plus staff tools for tracking, reconciliation and investor lookup with role-based access.",
      "Handled individual, corporate and minor applicants, checking BVN, NIN, CSCS/CHN, bank and broker details before submission.",
    ],
    stack: ["React", "TypeScript", "TanStack Start", "Supabase", "Tailwind", "Webhooks"],
  },
  {
    when: "May 2026 – now",
    year: "May 2026",
    role: "Backend Developer",
    org: "Lincoln City Property",
    project: "Mobile banking app for a microfinance business",
    now: true,
    points: [
      "Engineer and maintain the backend services and core business logic behind the app.",
      "Design and tune relational schemas and queries for reliability, security and speed.",
      "Test, troubleshoot and performance-tune for scale, and document architectures, APIs and workflows.",
    ],
    stack: ["Backend services", "Relational databases", "API docs"],
  },
  {
    when: "Feb – Mar 2026",
    year: "Feb 2026",
    role: "Backend Developer",
    org: "Gurox",
    points: [
      "Developed and maintained backend services and application logic.",
      "Built and managed database structures and queries, then tested and debugged for performance and scale.",
      "Documented processes so the team could pick them up later.",
    ],
  },
  {
    when: "Oct 2025 – Jan 2026",
    year: "Oct 2025",
    role: "Backend Developer",
    org: "Agreonpay",
    points: [
      "Designed and built RESTful API endpoints for web applications, working with UI/UX designers and frontend developers.",
      "Handled server-side logic, data processing and database work, and kept the backend fast and reliable.",
      "Helped build frontend screens.",
    ],
  },
  {
    when: "2 months",
    year: "Teaching",
    role: "Instructor & Mentor",
    org: "AI Instructor",
    points: [
      "Taught how modern AI systems work and how to use AI tools for learning, productivity and building.",
      "Covered AI risks (security weaknesses, misuse and limits) so students use it responsibly, with hands-on practice.",
    ],
  },
  {
    when: "2024 – now",
    year: "2024",
    role: "BSc Software Engineering",
    org: "University",
    points: ["Studying alongside work. Certificates in Python, Animation and the AI Starter Kit."],
  },
]

function Bus() {
  return (
    <svg className="tl-bus" viewBox="0 0 34 64" width="34" height="64" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="30" height="60" rx="9" fill="#ffc72c" stroke="#1b1847" strokeWidth="3" />
      <rect x="14" y="8" width="6" height="40" rx="3" fill="#1b1847" />
      <path d="M6 50h22l-2 8H8z" fill="#1b1847" />
      <rect x="6" y="59" width="6" height="3" rx="1.5" fill="#fff9e8" />
      <rect x="22" y="59" width="6" height="3" rx="1.5" fill="#fff9e8" />
    </svg>
  )
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [progress, setProgress] = useState(0)
  const [reached, setReached] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const list = listRef.current
      if (!list) return
      const r = list.getBoundingClientRect()
      const y = window.innerHeight * 0.55
      const p = Math.min(1, Math.max(0, (y - r.top) / r.height))
      setProgress(p)
      let n = 0
      nodeRefs.current.forEach((el) => {
        if (!el) return
        const b = el.getBoundingClientRect()
        if (b.top + b.height / 2 <= y) n++
      })
      setReached(n)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="experience" className="sec sec-paper experience" aria-labelledby="exp-title" data-stop="The road">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Stop n="04" name="Experience" />
            <Split as="h2" id="exp-title" className="display sec-title" text="The road / so far" lines />
          </div>
          <div className="sec-intro" data-reveal>
            <p>Four backend and full-stack roles in under a year, from a banking app to a ₦1.6bn IPO platform.</p>
            <a className="btn btn-ink exp-cv" href="/Hajoh_Wealth_CV.pdf" download>Download my CV</a>
          </div>
        </div>

        <ol className="tl" ref={listRef}>
          <li className="tl-road" aria-hidden="true">
            <span className="tl-fill" style={{ height: `${progress * 100}%` }} />
            <span className="tl-busbox" style={{ top: `${progress * 100}%` }}>
              <Bus />
            </span>
          </li>

          {JOBS.map((j, i) => (
            <li key={j.org + j.when} className={`tl-item ${i % 2 ? "is-right" : "is-left"}${reached > i ? " is-on" : ""}${j.now ? " is-now" : ""}`}>
              <span className="tl-node" ref={(el) => { nodeRefs.current[i] = el }} aria-hidden="true" />
              <div className="tl-when" aria-hidden="true">
                <b className="display">{j.year}</b>
                <span>{j.when}</span>
              </div>
              <article className={`tl-card${j.metrics ? " is-hero" : ""}${j.stack || j.metrics ? "" : " is-slim"}`}>
                <div className="tl-top">
                  <span className="tl-pill">{j.when}</span>
                  {j.now && <span className="tl-live">Current role</span>}
                </div>
                <h3 className="tl-org display">{j.org}</h3>
                <p className="tl-role">{j.role}</p>
                {j.project && <p className="tl-proj">{j.project}</p>}

                {j.metrics && (
                  <dl className="tl-metrics">
                    {j.metrics.map((m) => (
                      <div key={m.l}>
                        <dt>{m.l}</dt>
                        <dd className="display" data-count>{m.v}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <ul className="tl-points">
                  {j.points.map((p) => <li key={p}>{p}</li>)}
                </ul>

                {j.stack && (
                  <div className="feature-stack">
                    {j.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
