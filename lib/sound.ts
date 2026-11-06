// Tiny synthesized sounds (no audio files): a danfo horn and the bus bell.
// Off until the visitor chooses "Board with sound" or flips the toggle.

type Listener = (on: boolean) => void

let ctx: AudioContext | null = null
let on = false
const listeners = new Set<Listener>()

export function soundOn() {
  return on
}

export function setSound(v: boolean) {
  on = v
  if (v && !ctx) ctx = new AudioContext()
  if (v && ctx?.state === "suspended") ctx.resume()
  try {
    localStorage.setItem("wh-sound", v ? "1" : "0")
  } catch {}
  listeners.forEach((l) => l(v))
}

export function onSound(l: Listener) {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number) {
  if (!ctx) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0, start)
  g.gain.linearRampToValueAtTime(gain, start + 0.02)
  g.gain.setValueAtTime(gain, start + dur - 0.05)
  g.gain.linearRampToValueAtTime(0, start + dur)
  o.connect(g).connect(ctx.destination)
  o.start(start)
  o.stop(start + dur + 0.02)
}

/** Two short blasts, slightly out of tune with each other, like a tired horn. */
export function honk() {
  if (!on || !ctx) return
  const t = ctx.currentTime
  for (const [s, d] of [[0, 0.16], [0.22, 0.32]]) {
    tone(392, t + s, d, "square", 0.05)
    tone(466, t + s, d, "sawtooth", 0.035)
  }
}

/** The "ding" a passenger rings before their stop. */
export function bell() {
  if (!on || !ctx) return
  const t = ctx.currentTime
  tone(1318, t, 0.5, "sine", 0.07)
  tone(2637, t, 0.25, "sine", 0.02)
}
