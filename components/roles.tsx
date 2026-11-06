"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { isCalm } from "@/lib/boarding"

const ROLES = ["APIs that scale", "servers in C & Rust", "Android & Windows apps", "my own language", "sites that move"]

// "I build ___": the last words flip through what I make.
export default function Roles() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => {
      if (window.__introDone && !isCalm()) setI((v) => (v + 1) % ROLES.length)
    }, 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="roles">
      <span className="roles-k">I build</span>
      <span className="roles-slot" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={ROLES[i]}
            className="roles-word"
            initial={{ y: "110%", rotate: 6, opacity: 0 }}
            animate={{ y: "0%", rotate: 0, opacity: 1 }}
            exit={{ y: "-110%", rotate: -6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            {ROLES[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}
