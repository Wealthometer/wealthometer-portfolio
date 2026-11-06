"use client"

const SYSTEMS = [
  { lang: "TS", name: "Ometer", desc: "A programming language: lexer, parser, bytecode compiler and VM, with a built-in web server.", href: "https://github.com/Wealthometer/Ometer" },
  { lang: "TS", name: "Lisp interpreter", desc: "Read-eval-print loop with closures and macros.", href: "https://github.com/Wealthometer/Lisp-lntepreter" },
  { lang: "C", name: "Command-line shell", desc: "A bash-like shell with process management, pipes and built-ins.", href: "https://github.com/Wealthometer/Command-line-shell" },
  { lang: "C", name: "HTTP server", desc: "Parses requests and headers and writes responses over raw sockets. No frameworks.", href: "https://github.com/Wealthometer/HTTP-Server" },
  { lang: "C", name: "Memory allocator", desc: "My own malloc and free, with block splitting and coalescing.", href: "https://github.com/Wealthometer/Memory-allocator" },
  { lang: "C", name: "Huffman compressor", desc: "Compresses and decompresses files with Huffman coding.", href: "https://github.com/Wealthometer/File-Compression-Tool" },
  { lang: "C", name: "Text editor", desc: "A small terminal editor: cursor movement, editing and file I/O.", href: "https://github.com/Wealthometer/Text-editor" },
  { lang: "C++", name: "Web server", desc: "Serves static files over HTTP/1.1 connections.", href: "https://github.com/Wealthometer/Web-Server" },
  { lang: "Rust", name: "TCP/UDP chat server", desc: "Multi-client chat over both protocols on Rust's async runtime.", href: "https://github.com/Wealthometer/TCP-UDP-Chat-Server" },
  { lang: "Rust", name: "JWT auth server", desc: "Token-based authentication built on Warp.", href: "https://github.com/Wealthometer/rust-warp-jwt-yt" },
  { lang: "Go", name: "Friendlier Git CLI", desc: "Readable commits and a simpler branch flow on top of Git.", href: "https://github.com/Wealthometer/Human-Friendly-Git-CLI-Tool" },
  { lang: "x86", name: "Assembly programs", desc: "Arithmetic, memory and system calls, by hand.", href: "https://github.com/Wealthometer/Assembly-1" },
]

import { useEffect, useRef, useState } from "react"
import Split from "./split"
import { isCalm } from "@/lib/boarding"
import Stop from "./stop"

const CMD = "ls -l ~/under-the-hood"

// The low-level projects as a terminal listing. The command types itself when the
// terminal scrolls into view, then the rows print one after another.
export default function Systems() {
  const term = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState(0)
  const [printed, setPrinted] = useState(false)

  useEffect(() => {
    const el = term.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (isCalm()) {
        setTyped(CMD.length)
        setPrinted(true)
        return
      }
      let n = 0
      timer = window.setInterval(() => {
        n++
        setTyped(n)
        if (n >= CMD.length) {
          clearInterval(timer)
          window.setTimeout(() => setPrinted(true), 250)
        }
      }, 45)
    }, { threshold: 0.35 })
    io.observe(el)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [])

  return (
    <section id="systems" className="sec systems" aria-labelledby="systems-title" data-stop="Systems">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Stop n="06" name="Systems programming" />
            <Split as="h2" id="systems-title" className="display sec-title" text="Under / the hood" lines />
          </div>
          <p className="sec-intro" data-reveal>
            Frameworks hide a lot. To see what they hide, I rebuild the pieces underneath them — shells, servers,
            allocators and languages.
          </p>
        </div>

        <div className={`term${printed ? " is-printed" : ""}`} ref={term} data-reveal>
          <div className="term-bar">
            <i /><i /><i />
            <span>wealth@lagos: ~/under-the-hood</span>
          </div>
          <div className="term-body">
            <p className="term-cmd">
              <span className="term-ps">wealth@lagos</span>
              <span className="term-path">~</span>
              <span className="term-dollar">$</span> {CMD.slice(0, typed)}
              <span className="term-caret" aria-hidden="true" />
            </p>
            <p className="term-total">total {SYSTEMS.length}</p>
            <ul className="term-list">
              {SYSTEMS.map((x, i) => (
                <li key={x.name} style={{ "--i": i } as React.CSSProperties}>
                  <a href={x.href} target="_blank" rel="noreferrer">
                    <span className="term-perm" aria-hidden="true">drwxr-xr-x</span>
                    <span className="term-lang">{x.lang}</span>
                    <span className="term-name">{x.name.toLowerCase().replace(/[^a-z0-9+]+/g, "-")}</span>
                    <span className="term-desc">{x.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="term-cmd term-end">
              <span className="term-ps">wealth@lagos</span>
              <span className="term-path">~</span>
              <span className="term-dollar">$</span> <span className="term-caret is-blink" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
