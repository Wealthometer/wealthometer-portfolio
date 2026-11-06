import Split from "./split"
import Stop from "./stop"

type Shot = { src: string; alt: string; label: string; fit?: "cover" | "contain" }

type Build = {
  id: string
  name: string
  kind: string
  summary: string
  does: string[]
  eng: string[]
  stack: string[]
  tests: string
  live?: string
  code: string
  shots: Shot[]
}

export const BUILDS: Build[] = [
  {
    id: "switchboard",
    name: "Switchboard",
    kind: "Support ticketing SaaS",
    summary:
      "Customer support for small teams. Customers write in through a hosted help center; agents work a shared inbox with live presence, internal notes, response targets and reports.",
    does: [
      "Shared inbox with live counts, full-text search and views for mine, unassigned and at risk",
      "WebSockets show who has a ticket open and who is typing, so two agents never answer the same customer",
      "Response targets pause while waiting on the customer and flag misses once",
      "Help center with no passwords: signed email links, scoped to one customer, expiring after 7 days",
    ],
    eng: [
      "Tenant isolation in PostgreSQL row-level security, so a forgotten WHERE org_id can't leak data",
      "Side effects run after commit: retrying email queue, live events fanned out through Redis",
      "Attachments checked by magic bytes and served with a sandboxing CSP",
    ],
    stack: ["NestJS", "React", "PostgreSQL RLS", "Redis", "Socket.IO", "BullMQ"],
    tests: "69 tests",
    live: "https://switchboard-tau-bay.vercel.app/",
    code: "https://github.com/Wealthometer/switchboard",
    shots: [{ src: "/builds/switchboard.webp", alt: "Switchboard inbox with a wholesale pricing ticket open, its reply box and the SLA panel", label: "Inbox" }],
  },
  {
    id: "stallhouse",
    name: "Stallhouse",
    kind: "Multi-vendor marketplace",
    summary:
      "A marketplace for independent makers. Buyers fill one cart from many stalls and pay once; each stall gets its share minus commission and ships its own part of the order.",
    does: [
      "One cart across stalls, each with its own shipping rule, and one hosted checkout",
      "Sellers list items with options that carry their own price, stock and SKU, then ship with tracking",
      "Admins approve stalls, set commission, remove listings with a reason and refund any order",
      "Sales made before payout onboarding wait in a ledger and are paid out afterwards",
    ],
    eng: [
      "Stripe Connect with separate charges and transfers, linked by order id",
      "Stock is held while the buyer pays; tests cover two buyers racing for the last item",
      "Refunds reverse the matching transfer, including partial and repeated ones",
    ],
    stack: ["Next.js 15", "Drizzle", "PostgreSQL 16", "Stripe Connect", "Playwright"],
    tests: "Integration + Playwright",
    live: "https://stallhouse.vercel.app/",
    code: "https://github.com/Wealthometer/stallhouse",
    shots: [
      { src: "/builds/stallhouse-admin.webp", alt: "Stallhouse admin screen with a stall waiting for review and approve and reject controls", label: "Admin review" },
      { src: "/builds/stallhouse-product.webp", alt: "Stallhouse product page for a speckled stoneware mug with two priced options", label: "Product page", fit: "contain" },
    ],
  },
  {
    id: "diffwise",
    name: "Diffwise",
    kind: "AI pull-request reviewer",
    summary:
      "A GitHub App that reviews pull requests with built-in checks and Claude. One review per push, inline comments on the exact changed lines, and silence when there's nothing worth saying.",
    does: [
      "Every model finding must point at a line the PR actually added, or it is dropped",
      "Rule checks always run: leaked secrets, string-built SQL, disabled TLS checks, eval and weak hashing",
      "A dashboard shows each review, what was filtered out and why, and estimated cost per account",
    ],
    eng: [
      "Prompt-injection guards: diffs are untrusted data and model text is escaped before posting",
      "PostgreSQL job queue with SKIP LOCKED, leases, backoff and a dead-letter state",
      "An evaluation set of 27 labelled PRs: 17 with real bugs, 10 clean ones full of traps",
    ],
    stack: ["Fastify", "PostgreSQL", "Zod", "Anthropic API", "GitHub App"],
    tests: "99 tests",
    live: "https://diffwise.onrender.com/",
    code: "https://github.com/Wealthometer/diffwise",
    shots: [{ src: "/builds/diffwise.webp", alt: "Diffwise review page showing nothing reported and one low-severity MD5 finding filtered out", label: "Review detail" }],
  },
  {
    id: "portline",
    name: "Portline",
    kind: "Logistics platform",
    summary:
      "Courier, fleet, freight brokerage and a 3PL warehouse on one platform and one database. Every billable job is recorded once and billed into invoices customers see in their own portal.",
    does: [
      "Delivery runs check licence, insurance, double booking and weight before a run is planned",
      "Warehouse allocates all-or-nothing in pick-path order, retries backorders and ships into the courier network",
      "Freight carriers bid blind; a signed delivery document is required before a load counts as delivered",
      "Billing with gap-free invoice numbers, credits and tax, and charges that can't be billed twice",
    ],
    eng: [
      "Money in whole cents, rates in basis points, one rounding rule per step",
      "The database itself stops reserved stock exceeding stock on hand",
      "Stock rows locked in a fixed order, so simultaneous orders can't oversell or deadlock",
    ],
    stack: ["Spring Boot 4", "Java 21", "React 19", "PostgreSQL 16", "Redis", "Flyway"],
    tests: "28 + 5 Playwright",
    code: "https://github.com/Wealthometer/portline",
    shots: [
      { src: "/builds/portline-overview.webp", alt: "Portline overview dashboard with parcel counts, a bookings chart and today's delivery runs", label: "Overview" },
      { src: "/builds/portline-runs.webp", alt: "Portline delivery run with seven stops, load summary and a route map", label: "Delivery run", fit: "contain" },
      { src: "/builds/portline-pick.webp", alt: "Portline warehouse pick list with a barcode scan field", label: "Pick list" },
    ],
  },
  {
    id: "pingwell",
    name: "Pingwell",
    kind: "Uptime monitoring",
    summary:
      "Self-hosted uptime monitoring and incident management. It checks sites and APIs, opens an incident when one goes down, alerts the team and publishes a status page.",
    does: [
      "A monitor goes down only after N failures in a row and recovers after M successes, so blips don't page anyone",
      "Alerts to Slack, Discord, email and HMAC-signed webhooks, retried with backoff",
      "Public status pages with 90-day uptime bars; response-time charts with p95 latency",
    ],
    eng: [
      "SSRF-safe checker: follows redirects hop by hop and refuses private network addresses",
      "The paging rules live in one pure function covered by fast unit tests",
      "Alerts go through a transactional outbox; workers scale horizontally on Redis",
    ],
    stack: ["Fastify", "BullMQ", "React", "TanStack Query", "PostgreSQL", "Redis"],
    tests: "91 tests",
    live: "https://pingwell-three.vercel.app/",
    code: "https://github.com/Wealthometer/Pingwell",
    shots: [{ src: "/builds/pingwell.webp", alt: "Pingwell monitor page with uptime, response time chart, 90-day bars and recent incidents", label: "Monitor" }],
  },
  {
    id: "devdoctor",
    name: "DevDoctor",
    kind: "Open-source CLI toolkit",
    summary:
      "Eight pre-production checks for JavaScript and TypeScript projects in one npm package. npx devdoctor check runs everything that applies and returns one exit code for CI.",
    does: [
      "MigraGuard flags destructive or lock-heavy PostgreSQL migrations before they deploy",
      "RepoDoctor scores repo health 0–100; DepScope, EnvDoctor, CommitSmith, ArchWatch, PulseAPI and LogLens cover the rest",
      "Output as text, JSON, Markdown for PR comments or SARIF for code scanning",
    ],
    eng: [
      "Every finding comes with a fix, like “add it nullable, backfill, then SET NOT NULL”",
      "Each tool is also its own command and usable from code",
      "It checked Portline before release and caught a real import cycle",
    ],
    stack: ["Node.js", "TypeScript", "npm package", "SARIF"],
    tests: "72 tests",
    live: "https://devdoctor-site.vercel.app",
    code: "https://github.com/Wealthometer/devdoctor",
    shots: [{ src: "/builds/devdoctor.webp", alt: "Terminal output of MigraGuard and RepoDoctor listing errors, warnings and fixes", label: "Terminal", fit: "contain" }],
  },
]

// Each build is a card that sticks under the last one as you scroll, so the six stack
// into a deck (motion.tsx shrinks the ones underneath).
export default function Builds() {
  return (
    <section id="builds" className="sec sec-ink builds" aria-labelledby="builds-title" data-stop="Shipped">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <Stop n="02" name="Production builds" tone="yellow" />
            <Split as="h2" id="builds-title" className="display sec-title" text="Shipped" />
          </div>
          <p className="sec-intro" data-reveal>
            Six production-ready apps, each with real tests against real databases, Docker, CI, demo data and a full
            README.
          </p>
        </div>

        <div className="deck">
          {BUILDS.map((b, i) => (
            <article key={b.id} className="deck-card" style={{ "--i": i } as React.CSSProperties} aria-labelledby={`build-${b.id}`}>
              <div className="deck-inner">
                <header className="deck-head">
                  <span className="deck-n display">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 id={`build-${b.id}`} className="deck-title">{b.name}</h3>
                    <p className="deck-kind">{b.kind}</p>
                  </div>
                  <span className="bp-tests">{b.tests}</span>
                </header>
                <div className="deck-body">
                  <div className="deck-copy">
                    <p className="bp-summary">{b.summary}</p>
                    <div className="bp-cols">
                      <div>
                        <h4>What it does</h4>
                        <ul>{b.does.slice(0, 3).map((d) => <li key={d}>{d}</li>)}</ul>
                      </div>
                      <div>
                        <h4>How it holds up</h4>
                        <ul>{b.eng.map((d) => <li key={d}>{d}</li>)}</ul>
                      </div>
                    </div>
                    <div className="feature-stack">{b.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                    <div className="feature-links">
                      {b.live && <a className="text-link" href={b.live} target="_blank" rel="noreferrer">Visit the site</a>}
                      <a className="text-link" href={b.code} target="_blank" rel="noreferrer">View the code</a>
                    </div>
                  </div>
                  <a className="deck-shot" href={b.live ?? b.code} target="_blank" rel="noreferrer" tabIndex={-1} data-cursor={b.live ? "Visit" : "Code"}>
                    <span className="bw-bar"><i /><i /><i /><span>{b.name.toLowerCase()}</span></span>
                    <span className={`deck-img${b.shots[0].fit === "contain" ? " is-contain" : ""}`}>
                      <img src={b.shots[0].src} alt={b.shots[0].alt} width={1600} height={1000} loading="lazy" />
                    </span>
                    {b.shots[1] && (
                      <span className={`deck-img deck-img-2${b.shots[1].fit === "contain" ? " is-contain" : ""}`}>
                        <img src={b.shots[1].src} alt={b.shots[1].alt} width={1600} height={1000} loading="lazy" />
                      </span>
                    )}
                  </a>
                </div>
              </div>
            </article>
          ))}
          <div className="deck-next">
            <span className="display">Next up</span>
            <span>A fintech reconciliation app</span>
          </div>
        </div>
      </div>
    </section>
  )
}
