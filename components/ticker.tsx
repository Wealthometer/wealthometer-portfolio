const STACK = [
  "Spring Boot", "Next.js", "PostgreSQL", "React Native", "Node.js", "Redis", "NestJS", "TypeScript",
  "Java 21", "Rust", "Electron", "Tauri", "Docker", "Stripe Connect", "WebSockets", "Kubernetes", "Webhooks", "Supabase",
]

// A marquee that speeds up, skews and changes direction with your scroll (see motion.tsx).
export default function Ticker({
  items = STACK,
  dir = 1,
  speed = 40,
  className = "",
}: {
  items?: string[]
  dir?: 1 | -1
  speed?: number
  className?: string
}) {
  return (
    <div className={`ticker ${className}`} aria-hidden="true" data-ticker={dir} data-speed={speed}>
      <div className="ticker-track">
        <div className="ticker-set">{items.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="ticker-set">{items.map((s) => <span key={s + "2"}>{s}</span>)}</div>
      </div>
    </div>
  )
}
