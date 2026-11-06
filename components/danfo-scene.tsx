"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, Outlines, RoundedBox, Text } from "@react-three/drei"
import * as THREE from "three"

// A Lagos danfo built from primitives: toon-shaded, ink-outlined, with a loaded roof rack.
// It idles with an engine shake, turns toward the pointer, drives off as you scroll the
// hero away, and hops when you tap it (the parent shows the conductor's call).

const YELLOW = "#ffc72c"
const INK = "#1b1847"
const INK2 = "#322d7a"
const PAPER = "#fff9e8"
const CORAL = "#ff6b4a"
const MINT = "#7ee0b5"

type Props = { hop: React.RefObject<number>; reduced: boolean; onReady?: () => void }

function useToonGradient() {
  return useMemo(() => {
    const data = new Uint8Array([90, 180, 255])
    const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat)
    tex.minFilter = THREE.NearestFilter
    tex.magFilter = THREE.NearestFilter
    tex.needsUpdate = true
    return tex
  }, [])
}

function Toon({ color, emissive }: { color: string; emissive?: string }) {
  const grad = useToonGradient()
  return <meshToonMaterial color={color} gradientMap={grad} emissive={emissive ?? "#000"} emissiveIntensity={emissive ? 0.6 : 0} />
}

function Wheel({ position, spin }: { position: [number, number, number]; spin: React.RefObject<THREE.Group | null>[] }) {
  const ref = useRef<THREE.Group>(null)
  useEffect(() => {
    spin.push(ref)
  }, [spin])
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <group ref={ref}>
        <mesh>
          <cylinderGeometry args={[0.4, 0.4, 0.32, 24]} />
          <Toon color={INK} />
          <Outlines thickness={0.03} color={INK} />
        </mesh>
        <mesh position={[0, position[2] > 0 ? 0.17 : -0.17, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.04, 6]} />
          <Toon color={PAPER} />
        </mesh>
      </group>
    </group>
  )
}

// Pointer position across the whole window, -1..1, so the bus follows the mouse anywhere in the hero.
function usePointer() {
  const p = useRef({ x: 0, y: 0 }).current
  useEffect(() => {
    const move = (e: PointerEvent) => {
      p.x = (e.clientX / innerWidth) * 2 - 1
      p.y = -((e.clientY / innerHeight) * 2 - 1)
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [p])
  return p
}

function Bus({ hop, reduced }: Omit<Props, "onReady">) {
  const root = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const puffs = useRef<THREE.Mesh[]>([])
  const wheels = useMemo<React.RefObject<THREE.Group | null>[]>(() => [], [])
  const pointer = usePointer()
  const last = useRef({ drive: 0, hopT: 0 })

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const g = root.current
    const b = body.current
    if (!g || !b) return
    // Scroll: the hero is 100vh; as it leaves, the bus pulls away to the right.
    const p = Math.min(1.4, Math.max(0, window.scrollY / window.innerHeight))
    const drive = p * 9
    const moved = drive - last.current.drive
    last.current.drive = drive

    g.position.x = THREE.MathUtils.damp(g.position.x, drive, 6, dt)
    const yaw = reduced ? -0.55 : -0.55 + pointer.x * 0.45
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, yaw - p * 0.5, 4, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, reduced ? 0 : -pointer.y * 0.12, 4, dt)

    // Engine idle shake, plus the hop when tapped.
    if (hop.current && hop.current !== last.current.hopT) {
      last.current.hopT = hop.current
    }
    const since = (performance.now() - last.current.hopT) / 1000
    const hopY = last.current.hopT && since < 0.7 ? Math.sin((since / 0.7) * Math.PI) * 0.9 : 0
    const shake = reduced ? 0 : Math.sin(t * 38) * 0.012 + Math.sin(t * 23) * 0.008
    b.position.y = shake + hopY
    b.rotation.z = reduced ? 0 : Math.sin(t * 31) * 0.006 + (hopY ? Math.sin(since * 14) * 0.05 : 0)

    // Wheels turn with distance driven, and slowly at idle.
    const roll = moved / 0.4 + (reduced ? 0 : dt * 0.6)
    for (const w of wheels) if (w.current) w.current.rotation.y -= roll

    // Exhaust puffs drift back and fade.
    puffs.current.forEach((m, i) => {
      if (!m) return
      const k = reduced ? 0.4 : (t * 0.9 + i / 3) % 1
      m.position.set(-2.45 - k * 1.3, 0.35 + k * 0.7, -0.55 - k * 0.2)
      const s = 0.12 + k * 0.38
      m.scale.setScalar(s)
      ;(m.material as THREE.MeshToonMaterial).opacity = (1 - k) * 0.9
    })
  })

  const windows = [-1.35, -0.55, 0.25, 1.05]

  return (
    <group ref={root} position={[0, -0.9, 0]} rotation={[0, -0.55, 0]}>
      <group ref={body}>
        {/* lower body */}
        <RoundedBox args={[4.4, 1.15, 1.9]} radius={0.16} smoothness={3} position={[0, 0.95, 0]}>
          <Toon color={YELLOW} />
          <Outlines thickness={0.035} color={INK} />
        </RoundedBox>
        {/* cabin */}
        <RoundedBox args={[4.15, 0.95, 1.84]} radius={0.22} smoothness={3} position={[-0.08, 1.98, 0]}>
          <Toon color={YELLOW} />
          <Outlines thickness={0.035} color={INK} />
        </RoundedBox>
        {/* the black stripes every danfo wears */}
        {[1.3, 0.62].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[4.42, 0.1, 1.92]} />
            <Toon color={INK} />
          </mesh>
        ))}
        {/* side windows */}
        {windows.map((x) =>
          [0.93, -0.93].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 2.02, z]}>
              <boxGeometry args={[0.66, 0.5, 0.02]} />
              <Toon color={INK2} emissive="#1a165a" />
            </mesh>
          )),
        )}
        {/* windscreen */}
        <mesh position={[2.02, 2.02, 0]} rotation={[0, 0, -0.12]}>
          <boxGeometry args={[0.04, 0.6, 1.6]} />
          <Toon color={INK2} emissive="#1a165a" />
        </mesh>
        {/* lights, bumpers, plate */}
        {[0.6, -0.6].map((z) => (
          <mesh key={z} position={[2.21, 0.95, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 0.06, 16]} />
            <Toon color={PAPER} emissive={PAPER} />
          </mesh>
        ))}
        {[2.26, -2.26].map((x) => (
          <mesh key={x} position={[x, 0.42, 0]}>
            <boxGeometry args={[0.14, 0.2, 1.96]} />
            <Toon color={INK} />
          </mesh>
        ))}
        <mesh position={[2.27, 0.62, 0]}>
          <boxGeometry args={[0.03, 0.18, 0.6]} />
          <Toon color={PAPER} />
        </mesh>
        <Text position={[2.295, 0.62, 0]} rotation={[0, Math.PI / 2, 0]} fontSize={0.11} color={INK} anchorX="center" anchorY="middle" font="/fonts/JetBrainsMono-Bold.woff">
          LAG 2026
        </Text>
        {/* painted side lettering */}
        <Text position={[-0.1, 0.98, 0.962]} fontSize={0.42} color={INK} anchorX="center" anchorY="middle" font="/fonts/Jokerman.otf">
          Wealthometer
        </Text>
        <Text position={[-0.1, 0.98, -0.962]} rotation={[0, Math.PI, 0]} fontSize={0.42} color={INK} anchorX="center" anchorY="middle" font="/fonts/Jokerman.otf">
          Wealthometer
        </Text>
        {/* roof rack and luggage */}
        <mesh position={[-0.2, 2.52, 0]}>
          <boxGeometry args={[3.2, 0.06, 1.6]} />
          <Toon color={INK} />
        </mesh>
        <RoundedBox args={[1.1, 0.5, 0.9]} radius={0.08} position={[-0.9, 2.8, 0.15]} rotation={[0, 0.12, 0]}>
          <Toon color={CORAL} />
          <Outlines thickness={0.03} color={INK} />
        </RoundedBox>
        <RoundedBox args={[0.8, 0.42, 0.7]} radius={0.12} position={[0.35, 2.75, -0.2]} rotation={[0, -0.2, 0]}>
          <Toon color={MINT} />
          <Outlines thickness={0.03} color={INK} />
        </RoundedBox>
        <RoundedBox args={[0.55, 0.32, 0.55]} radius={0.1} position={[0.3, 3.1, -0.15]} rotation={[0, 0.4, 0]}>
          <Toon color={PAPER} />
          <Outlines thickness={0.03} color={INK} />
        </RoundedBox>
        {/* exhaust pipe */}
        <mesh position={[-2.28, 0.32, -0.55]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.2, 10]} />
          <Toon color={INK} />
        </mesh>
      </group>
      {[1.4, -1.4].map((x) => [0.88, -0.88].map((z) => <Wheel key={`${x}${z}`} position={[x, 0.4, z]} spin={wheels} />))}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { if (m) puffs.current[i] = m }}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshToonMaterial color={PAPER} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  )
}

export default function DanfoScene({ hop, reduced, onReady }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const [loop, setLoop] = useState<"always" | "never">("always")

  // Stop rendering while the hero is off screen.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLoop(e.isIntersecting ? "always" : "never"))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="danfo-canvas">
      <Canvas
        flat
        dpr={typeof window !== "undefined" && innerWidth < 900 ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 2.2, 10.5], fov: 32 }}
        frameloop={loop}
        gl={{ antialias: true, alpha: true }}
        onCreated={() => onReady?.()}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <Bus hop={hop} reduced={reduced} />
        <ContactShadows position={[0, -0.9, 0]} opacity={0.35} scale={14} blur={2.2} far={3} color={INK} />
      </Canvas>
    </div>
  )
}
