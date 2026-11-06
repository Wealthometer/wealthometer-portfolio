"use client"

import { useState } from "react"
import { PROJECTS, type Project } from "@/lib/projects"
import Split from "./split"
import Stop from "./stop"
import Park from "./park"

type Filter = "all" | "apps" | "frontend" | "fullstack" | "systems"

const LABELS: Record<Filter, string> = {
  all: "All",
  apps: "Apps",
  frontend: "Front-end",
  fullstack: "Full-stack",
  systems: "Systems & tools",
}

const ALL: Project[] = [...PROJECTS.apps, ...PROJECTS.fullstack, ...PROJECTS.frontend, ...PROJECTS.systems]
const INITIAL = 10

export default function Archive() {
  const [filter, setFilter] = useState<Filter>("all")
  const [expanded, setExpanded] = useState(false)

  const list = filter === "all" ? ALL : PROJECTS[filter]
  const shown = expanded ? list : list.slice(0, INITIAL)

  return (
    <section id="archive" className="sec sec-paper" aria-labelledby="archive-title" data-stop="Everything else">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Stop n="07" name="All projects" />
            <Split as="h2" id="archive-title" className="display sec-title" text="Everything / else" lines />
          </div>
          <p className="sec-intro" data-reveal>
            {`${ALL.length} projects, from Android and Windows apps to a microservices setup in Spring Boot. Filter by what you're hiring for.`}
          </p>
        </div>
      </div>

      <Park />

      <div className="wrap">
        <div className="filters" role="group" aria-label="Filter projects">
          {(Object.keys(LABELS) as Filter[]).map((f) => (
            <button
              key={f}
              className="filter"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f)
                setExpanded(false)
              }}
            >
              {LABELS[f]}
              <span className="count">{f === "all" ? ALL.length : PROJECTS[f].length}</span>
            </button>
          ))}
        </div>

        <div role="list" data-stagger>
          {shown.map((p) => (
            <div role="listitem" key={p.title} className="arc-row">
              <span className="arc-title">{p.title}{p.badge && <em className="arc-badge">{p.badge}</em>}</span>
              <span className="arc-desc">{p.desc}</span>
              <span className="arc-tech">{p.tech.join(", ")}</span>
              <span className="arc-links">
                {p.link && (
                  <a className="text-link" href={p.link} target="_blank" rel="noreferrer">{PROJECTS.apps.includes(p) ? "Get it" : "Live"}</a>
                )}
                {p.github && (
                  <a className="text-link" href={p.github} target="_blank" rel="noreferrer">Code</a>
                )}
              </span>
            </div>
          ))}
        </div>

        {list.length > INITIAL && (
          <div className="arc-more">
            <button className="btn btn-line" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
              {expanded ? "Show fewer" : `Show all ${list.length}`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
