"use client"

import { useEffect, useState } from "react"

// The current time in Lagos, updated every second. Renders nothing on the server so the
// first paint never shows a wrong time.
export default function LagosTime({ seconds = false }: { seconds?: boolean }) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  if (!now) return <span className="lagos-time">--:--</span>
  const text = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : undefined,
    hour12: false,
  }).format(now)
  return <time className="lagos-time" dateTime={now.toISOString()}>{text}</time>
}
