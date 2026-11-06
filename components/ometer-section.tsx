import OmeterPlayground from "./ometer-playground"
import Split from "./split"
import Stop from "./stop"

const STEPS = [
  { name: "Lexer", what: "Reads your text and cuts it into tokens." },
  { name: "Parser", what: "Recursive descent turns tokens into a syntax tree." },
  { name: "Compiler", what: "Walks the tree and emits bytecode." },
  { name: "VM", what: "A stack machine runs it, web server included." },
]

export default function OmeterSection() {
  return (
    <section id="ometer" className="sec sec-ink ometer" aria-labelledby="ometer-title" data-stop="Ometer">
      <div className="wrap ometer-grid">
        <div className="ometer-copy">
          <Stop n="01" name="Run my language" tone="yellow" />
          <Split as="h2" id="ometer-title" className="display sec-title" text="Ometer" />
          <p className="ometer-lede" data-reveal>
            A dynamically typed language for the web that I wrote from scratch in TypeScript. The real engine is running
            in this editor: change the code and press Run.
          </p>
          <ol className="ometer-steps">
            {STEPS.map((s, i) => (
              <li key={s.name} className="ometer-step">
                <span className="ometer-step-n">{String(i + 1).padStart(2, "0")}</span>
                <b>{s.name}</b>
                <span>{s.what}</span>
              </li>
            ))}
          </ol>
          <p className="ometer-links" data-reveal>
            <a className="text-link" href="https://github.com/Wealthometer/Ometer" target="_blank" rel="noreferrer">Read the source</a>
            <a className="text-link" href="https://github.com/Wealthometer/Ometer-Landing-Page" target="_blank" rel="noreferrer">Landing page</a>
            <span className="stars">★ 7 on GitHub</span>
          </p>
        </div>

        <div className="ometer-stage">
          <a href="#contact" className="sticker" aria-label="Hire me">
            <svg className="sticker-ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="sticker-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
              </defs>
              <text>
                <textPath href="#sticker-circle">EDIT ✦ RUN ✦ BREAK IT ✦ HIRE ME ✦</textPath>
              </text>
            </svg>
            <svg className="sticker-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <div className="pg-wrap">
            <OmeterPlayground />
          </div>
        </div>
      </div>
    </section>
  )
}
