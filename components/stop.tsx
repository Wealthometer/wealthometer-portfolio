// A bus-stop sign used as each section's eyebrow: the page is one danfo route.
import { ROUTE } from "@/lib/route"

export default function Stop({ n, name, tone = "ink" }: { n: string; name: string; tone?: "ink" | "yellow" }) {
  const place = ROUTE[Number(n)]?.place
  return (
    <p className={`stop stop-${tone}`} data-reveal>
      <span className="stop-pole" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16"><rect x="4" y="3" width="16" height="15" rx="4" fill="currentColor" /><rect x="7" y="6" width="10" height="5" rx="1.5" fill="var(--stop-bg)" /><circle cx="8" cy="20" r="1.8" fill="currentColor" /><circle cx="16" cy="20" r="1.8" fill="currentColor" /></svg>
      </span>
      <span className="stop-n">Stop {n}</span>
      {place && <span className="stop-place">{place}</span>}
      <span className="stop-name">{name}</span>
    </p>
  )
}
