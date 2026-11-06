"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { honk as horn } from "@/lib/sound"

const DanfoScene = dynamic(() => import("./danfo-scene"), { ssr: false })

const CALLS = ["Oshodi! Oshodi!", "CMS, enter with your change!", "Ojuelegba, one chance!", "Wole! Wole!", "Yaba, straight!", "Ikeja along! Hire me!"]

function hasWebGL() {
  try {
    const c = document.createElement("canvas")
    return !!(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}

// The hero's danfo. Tap it and the conductor shouts the route.
export default function Danfo() {
  const hop = useRef(0)
  const [gl, setGl] = useState<boolean | null>(null)
  const [reduced, setReduced] = useState(false)
  const [call, setCall] = useState<{ id: number; text: string } | null>(null)
  const n = useRef(0)

  useEffect(() => {
    setGl(hasWebGL())
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  useEffect(() => {
    if (!call) return
    const t = setTimeout(() => setCall(null), 1800)
    return () => clearTimeout(t)
  }, [call])

  const honk = () => {
    hop.current = performance.now()
    horn()
    setCall({ id: Date.now(), text: CALLS[n.current++ % CALLS.length] })
  }

  return (
    <div className="danfo" data-cursor="Tap me">
      <button type="button" className="danfo-hit" onClick={honk} aria-label="Tap the danfo" />
      {gl === false && <FlatBus />}
      {gl && <DanfoScene hop={hop} reduced={reduced} />}
      <AnimatePresence>
        {call && (
          <motion.p
            key={call.id}
            className="danfo-call display"
            initial={{ opacity: 0, scale: 0.3, rotate: -12, y: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: -4, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: -30 }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
            aria-live="polite"
          >
            {call.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function FlatBus() {
  return (
    <svg className="danfo-flat" viewBox="0 0 220 120" aria-hidden="true">
      <rect x="10" y="20" width="200" height="80" rx="16" fill="#ffc72c" stroke="#1b1847" strokeWidth="5" />
      <rect x="10" y="62" width="200" height="7" fill="#1b1847" />
      <rect x="10" y="80" width="200" height="5" fill="#1b1847" />
      {[30, 70, 110, 150].map((x) => <rect key={x} x={x} y="30" width="30" height="22" rx="4" fill="#322d7a" />)}
      <circle cx="55" cy="102" r="14" fill="#1b1847" />
      <circle cx="165" cy="102" r="14" fill="#1b1847" />
    </svg>
  )
}
