// What I build, as giant lines of type that slide in opposite directions as you scroll.
const LINES: { words: string[]; dir: number }[] = [
  { words: ["APIs", "Auth", "Webhooks"], dir: 1 },
  { words: ["Servers in C", "Rust"], dir: -1 },
  { words: ["Android", "Windows", "Web"], dir: 1 },
  { words: ["Compilers", "VMs"], dir: -1 },
  { words: ["Motion"], dir: 1 },
]

export default function Lines() {
  return (
    <section className="lines" aria-label="What I build">
      <p className="sr-only">I build APIs, auth and webhooks; servers in C and Rust; Android, Windows and web apps; compilers and virtual machines; and motion.</p>
      {LINES.map((l, i) => (
        <div key={i} className="lines-row display" data-line={l.dir} aria-hidden="true">
          {l.words.map((w, j) => (
            <span key={w} className="lines-item">
              {j > 0 && <i className={`lines-dash tone-${(i + j) % 3}`} />}
              <span className={i % 2 ? "lines-outline" : undefined}>{w}</span>
            </span>
          ))}
        </div>
      ))}
    </section>
  )
}
