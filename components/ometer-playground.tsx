"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Lexer } from "@/lib/ometer/lexer"
import { Parser } from "@/lib/ometer/parser"
import { Compiler } from "@/lib/ometer/compiler"
import { VM } from "@/lib/ometer/vm"

type Line = { kind: "out" | "err" | "sys" | "res"; text: string }
type Route = { method: string; path: string }

const EXAMPLES: { file: string; code: string }[] = [
  {
    file: "hello.om",
    code: `// Hello World in Ometer
import web

let name = "Ometer"
let version = 0.1

fn greet(who) {
  return "Hello from " + who + "!"
}

print(greet(name))

// Simple web server
let app = web.create()

app.get("/", fn(req, res) {
  res.send("Welcome to Ometer v" + version)
})

app.get("/greet", fn(req, res) {
  let msg = greet("the web")
  res.json({ message: msg, status: 200 })
})

app.listen(3000)
`,
  },
  {
    file: "fizzbuzz.om",
    code: `// FizzBuzz, the classic warm-up
let i = 1
while (i <= 15) {
  if (i % 15 == 0) {
    print("FizzBuzz")
  } else if (i % 3 == 0) {
    print("Fizz")
  } else if (i % 5 == 0) {
    print("Buzz")
  } else {
    print(i)
  }
  i += 1
}
`,
  },
  {
    file: "closures.om",
    code: `// Functions are values, and they remember their scope
fn counter(start) {
  let n = start
  return fn() {
    n += 1
    return n
  }
}

let next = counter(40)
next()
print(next())

let langs = ["C", "Rust", "Go", "TypeScript", "Ometer"]
for (lang in langs) {
  if (lang == "Ometer") {
    print(lang + " <- I wrote this one")
  } else {
    print(lang)
  }
}
print("total: " + arr.len(langs))
`,
  },
]

const KEYWORDS = new Set(["let", "fn", "return", "if", "else", "while", "for", "in", "import", "print", "true", "false", "null", "break", "continue"])

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function highlight(code: string) {
  const re = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|([A-Za-z_][A-Za-z0-9_]*)/g
  let out = ""
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    out += escapeHtml(code.slice(last, m.index))
    const t = escapeHtml(m[0])
    if (m[1]) out += `<span class="tk-com">${t}</span>`
    else if (m[2]) out += `<span class="tk-str">${t}</span>`
    else if (m[3]) out += `<span class="tk-num">${t}</span>`
    else if (m[4]) out += KEYWORDS.has(m[4]) ? `<span class="tk-kw">${t}</span>` : `<span class="tk-fn">${t}</span>`
    else if (m[5]) out += KEYWORDS.has(m[5]) ? `<span class="tk-kw">${t}</span>` : t
    last = m.index + m[0].length
  }
  out += escapeHtml(code.slice(last))
  // trailing newline keeps the overlay height in sync with the textarea
  return out + "\n"
}

export default function OmeterPlayground() {
  const [active, setActive] = useState(0)
  const [sources, setSources] = useState(() => EXAMPLES.map((e) => e.code))
  const [lines, setLines] = useState<Line[]>([])
  const [routes, setRoutes] = useState<Route[]>([])
  const [ms, setMs] = useState<number | null>(null)
  const requestRef = useRef<((method: string, url: string) => string) | null>(null)
  const taRef = useRef<HTMLTextAreaElement>(null)
  const preRef = useRef<HTMLPreElement>(null)
  const gutterRef = useRef<HTMLDivElement>(null)
  const outRef = useRef<HTMLDivElement>(null)

  const code = sources[active]
  const html = useMemo(() => highlight(code), [code])
  const lineCount = code.split("\n").length

  const run = useCallback((src: string) => {
    const buf: Line[] = []
    setRoutes([])
    requestRef.current = null
    const t0 = performance.now()
    try {
      const vm = new VM()
      vm.out = (text) => buf.push({ kind: text.startsWith("🚀") ? "sys" : "out", text })
      vm.onListen = (_port, rs, request) => {
        requestRef.current = request
        setRoutes(rs)
      }
      const chunk = new Compiler().compile(new Parser(new Lexer(src).tokenize()).parse())
      vm.run(chunk)
    } catch (e) {
      buf.push({ kind: "err", text: e instanceof Error ? e.message : String(e) })
    }
    setMs(performance.now() - t0)
    if (buf.length === 0) buf.push({ kind: "sys", text: "(no output — add a print() call)" })
    setLines(buf)
  }, [])

  // One orchestrated moment: the first example runs itself on load.
  useEffect(() => {
    run(EXAMPLES[0].code)
  }, [run])

  useEffect(() => {
    outRef.current?.scrollTo({ top: outRef.current.scrollHeight })
  }, [lines])

  const sendRequest = (r: Route) => {
    if (!requestRef.current) return
    const res = requestRef.current(r.method, r.path)
    setLines((prev) => [...prev, { kind: "sys", text: `→ ${r.method} ${r.path}` }, { kind: "res", text: res }])
  }

  const syncScroll = () => {
    const ta = taRef.current
    if (!ta) return
    if (preRef.current) {
      preRef.current.scrollTop = ta.scrollTop
      preRef.current.scrollLeft = ta.scrollLeft
    }
    if (gutterRef.current) gutterRef.current.style.transform = `translateY(${-ta.scrollTop}px)`
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault()
      run(code)
    }
  }

  const switchTab = (i: number) => {
    setActive(i)
    run(sources[i])
    requestAnimationFrame(() => {
      if (taRef.current) taRef.current.scrollTop = 0
      syncScroll()
    })
  }

  return (
    <div className="pg">
      <div className="pg-bar">
        <div className="pg-tabs" role="tablist" aria-label="Example programs">
          {EXAMPLES.map((ex, i) => (
            <button
              key={ex.file}
              role="tab"
              aria-selected={i === active}
              className="pg-tab"
              onClick={() => switchTab(i)}
            >
              {ex.file}
            </button>
          ))}
        </div>
        <button className="pg-run" onClick={() => run(code)}>
          Run <kbd>⌘↵</kbd>
        </button>
      </div>

      <div className="pg-editor">
        <div className="pg-gutter" ref={gutterRef} aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre ref={preRef} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
        <textarea
          ref={taRef}
          value={code}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label={`Ometer source code, ${EXAMPLES[active].file}. Press Control or Command plus Enter to run.`}
          onChange={(e) => {
            const v = e.target.value
            setSources((prev) => prev.map((s, i) => (i === active ? v : s)))
          }}
          onScroll={syncScroll}
          onKeyDown={onKeyDown}
        />
      </div>

      <div className="pg-out" ref={outRef} aria-live="polite">
        <div className="pg-out-head">
          <span>Output</span>
          {ms !== null && <span>ran in {ms < 1 ? "<1" : Math.round(ms)} ms</span>}
        </div>
        {lines.map((l, i) => (
          <div key={i} className={`pg-line ${l.kind === "out" ? "" : l.kind}`}>
            {l.text}
          </div>
        ))}
        {routes.length > 0 && (
          <div className="pg-routes">
            {routes.map((r) => (
              <button key={r.method + r.path} className="pg-route" onClick={() => sendRequest(r)}>
                Send {r.method} {r.path}
              </button>
            ))}
            <button className="pg-route ghost" onClick={() => sendRequest({ method: "GET", path: "/missing" })}>
              Send GET /missing
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
