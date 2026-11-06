// Motion preference and the boarding moment.
//
// Visitors choose at the gate. If their device asks for reduced motion, the gate offers
// a "Calm ride" (pre-selected) next to the full one, and the choice is remembered.
// Everything animated waits for boarding before it starts, so it can read the choice.

declare global {
  interface Window {
    __calm?: boolean
    __introDone?: boolean
  }
}

export const MOTION_KEY = "wh-motion"

export function deviceWantsCalm() {
  return typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function storedMotion(): "calm" | "full" | null {
  try {
    const v = localStorage.getItem(MOTION_KEY)
    return v === "calm" || v === "full" ? v : null
  } catch {
    return null
  }
}

/** True when the page should stay still. Only meaningful after boarding. */
export function isCalm() {
  if (typeof window === "undefined") return false
  if (typeof window.__calm === "boolean") return window.__calm
  const s = storedMotion()
  return s ? s === "calm" : deviceWantsCalm()
}

export function setCalm(calm: boolean) {
  window.__calm = calm
  try {
    localStorage.setItem(MOTION_KEY, calm ? "calm" : "full")
  } catch {}
  const root = document.documentElement
  root.classList.toggle("calm", calm)
  if (calm) root.classList.remove("m")
  else root.classList.add("m")
}

/** Run once the visitor has boarded (immediately if they already have). */
export function whenBoarded(fn: () => void) {
  if (window.__introDone) {
    fn()
    return () => {}
  }
  const h = () => fn()
  window.addEventListener("intro", h, { once: true })
  return () => window.removeEventListener("intro", h)
}

export function board() {
  window.__introDone = true
  window.dispatchEvent(new Event("intro"))
}
