import LagosTime from "./lagos-time"
import Split from "./split"
import Stop from "./stop"

const TOOLBOX = [
  { group: "Back end", items: ["Java", "Spring Boot", "Node.js", "NestJS", "Express", "FastAPI", "Go", "Rust", "Laravel"] },
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "GSAP", "Three.js", "Tailwind", "Vue", "Svelte"] },
  { group: "Mobile & desktop", items: ["React Native", "Expo", "Flutter", "Kotlin", "Electron", "Tauri"] },
  { group: "Systems", items: ["C", "C++", "Rust", "x86 Assembly", "Sockets", "Memory management"] },
  { group: "Data & cloud", items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Redis", "Docker", "Kubernetes", "GitHub Actions"] },
  { group: "Design & 3D", items: ["Figma", "Blender", "WebGL", "Canvas", "SVG animation"] },
]

const LANGS = ["Java", "Rust", "Go", "C", "C++", "Python", "TypeScript", "PHP", "Kotlin", "Dart", "Lisp", "Prolog", "Ometer"]

export default function About() {
  return (
    <section id="about" className="sec sec-ink about" aria-labelledby="about-title" data-stop="About">
      <div className="wrap">
        <div className="bento" data-stagger>
          <div className="bento-card b-bio">
            <Stop n="08" name="Who's driving" tone="yellow" />
            <Split as="h2" id="about-title" className="display sec-title" text="About me" />
            <p>
              I&apos;m Wealth, a full-stack developer in Lagos who leans towards the back end: APIs, auth, real-time
              systems and the infrastructure under them.
            </p>
            <p>
              I learn by building the thing itself. That&apos;s how I ended up with <strong>Ometer</strong>, a language
              with its own compiler and VM, and <strong>FlowCSS</strong>, a CSS framework — and why my GitHub has
              servers in C next to GSAP landing pages.
            </p>
          </div>

          <div className="bento-card b-fact ticket tone-yellow" data-glyph="{ }">
            <span className="ticket-head" aria-hidden="true"><span>Danfo ticket</span><span>No. 0600</span></span>
            <b className="display" data-count>600+</b>
            <span className="ticket-foot">repositories on GitHub</span>
          </div>
          <div className="bento-card b-fact ticket tone-coral" data-glyph="₦">
            <span className="ticket-head" aria-hidden="true"><span>Danfo ticket</span><span>No. 1600</span></span>
            <b className="display" data-count>₦1.6bn</b>
            <span className="ticket-foot">processed by the Dangote IPO platform I built</span>
          </div>
          <div className="bento-card b-now">
            <span className="b-label"><i aria-hidden="true" />Right now</span>
            <b>Open to work</b>
            <span>Freelance projects and full-time backend or full-stack roles</span>
            <a className="b-now-cta" href="#contact">Board with me <span aria-hidden="true">→</span></a>
          </div>
          <div className="bento-card b-clock ticket tone-mint" data-glyph="◷">
            <span className="ticket-head" aria-hidden="true"><span>In Lagos</span><span>WAT · UTC+1</span></span>
            <b className="display"><LagosTime /></b>
            <span className="ticket-foot">I reply within a day</span>
          </div>

          <div className="bento-card b-langs">
            <span className="b-label"><b className="display" data-count>15+</b> languages I write</span>
            <div className="b-cloud">
              {LANGS.map((l, i) => <span key={l} className={`b-pill tone-${i % 4}`}>{l}</span>)}
            </div>
          </div>

          <div className="bento-card b-tools">
            {TOOLBOX.map((t) => (
              <div key={t.group}>
                <h3>{t.group}</h3>
                <p>{t.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
