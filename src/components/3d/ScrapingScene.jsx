import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import { CameraRig, Halo, Lighting, Particles, TONES } from './primitives'

const W = 4.6
const H = 3.0

/**
 * A floating 3D browser window. Every panel inside it is an abstract block —
 * deliberately no real website content is represented.
 */
function BrowserWindow({ stage }) {
  const group = useRef()

  const rows = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        y: H / 2 - 1.0 - i * 0.36,
        w: 1.2 + Math.abs(Math.sin(i * 1.9)) * 2.2,
      })),
    [],
  )

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = -0.34 + Math.sin(t * 0.28) * 0.07
    group.current.rotation.x = Math.sin(t * 0.22) * 0.045
    group.current.position.y = Math.sin(t * 0.5) * 0.09
  })

  return (
    <group ref={group}>
      {/* chrome */}
      <mesh raycast={() => null}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#0a0f1a" roughness={0.55} metalness={0.35} transparent opacity={0.94} />
      </mesh>

      <Line
        points={[
          [-W / 2, -H / 2, 0.01],
          [W / 2, -H / 2, 0.01],
          [W / 2, H / 2, 0.01],
          [-W / 2, H / 2, 0.01],
          [-W / 2, -H / 2, 0.01],
        ]}
        color={TONES.blue}
        lineWidth={1.4}
        transparent
        opacity={0.65}
        raycast={() => null}
      />

      {/* title bar */}
      <mesh position={[0, H / 2 - 0.22, 0.012]} raycast={() => null}>
        <planeGeometry args={[W - 0.04, 0.42]} />
        <meshBasicMaterial color="#111827" transparent opacity={0.95} />
      </mesh>
      {[-1, 0, 1].map((i) => (
        <mesh key={i} position={[-W / 2 + 0.32 + i * 0.22 + 0.22, H / 2 - 0.22, 0.02]} raycast={() => null}>
          <circleGeometry args={[0.055, 12]} />
          <meshBasicMaterial color={['#ef4444', '#f59e0b', '#22c55e'][i + 1]} transparent opacity={0.7} />
        </mesh>
      ))}
      {/* address field */}
      <mesh position={[0.35, H / 2 - 0.22, 0.02]} raycast={() => null}>
        <planeGeometry args={[2.9, 0.2]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>

      {/* abstract page content */}
      {rows.map((r, i) => (
        <mesh key={i} position={[-W / 2 + 0.35 + r.w / 2, r.y, 0.015]} raycast={() => null}>
          <planeGeometry args={[r.w, 0.11]} />
          <meshBasicMaterial color={i === 0 ? TONES.cyan : '#475569'} transparent opacity={i === 0 ? 0.8 : 0.45} />
        </mesh>
      ))}

      {/* the field the run is targeting */}
      <mesh position={[W / 2 - 1.15, -H / 2 + 0.75, 0.016]} raycast={() => null}>
        <planeGeometry args={[1.7, 0.72]} />
        <meshBasicMaterial color={TONES.cyan} transparent opacity={0.11} />
      </mesh>
      <Line
        points={[
          [W / 2 - 2.0, -H / 2 + 0.39, 0.02],
          [W / 2 - 0.3, -H / 2 + 0.39, 0.02],
          [W / 2 - 0.3, -H / 2 + 1.11, 0.02],
          [W / 2 - 2.0, -H / 2 + 1.11, 0.02],
          [W / 2 - 2.0, -H / 2 + 0.39, 0.02],
        ]}
        color={TONES.cyan}
        lineWidth={1.4}
        transparent
        opacity={0.85}
        raycast={() => null}
      />
      <Html
        center
        distanceFactor={10}
        position={[W / 2 - 1.15, -H / 2 + 0.75, 0.06]}
        zIndexRange={[25, 0]}
        wrapperClass="select-none"
      >
        <div
          className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-300"
          style={{ pointerEvents: 'none', textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}
        >
          target field
        </div>
      </Html>

      {/* Kept small deliberately: a halo scaled to cover the window is a
          full-viewport additive blend every frame, which is the single most
          expensive thing in this scene on a weak GPU. */}
      <Halo color={TONES.blue} scale={5} opacity={0.16} />
    </group>
  )
}

/** The automated cursor, hopping between targets the way a Selenium run does. */
function AutomationCursor() {
  const mesh = useRef()
  const ring = useRef()

  const waypoints = useMemo(
    () => [
      new THREE.Vector3(0.35, H / 2 - 0.22, 0.14),
      new THREE.Vector3(-0.9, H / 2 - 1.36, 0.14),
      new THREE.Vector3(0.6, H / 2 - 2.08, 0.14),
      new THREE.Vector3(W / 2 - 1.15, -H / 2 + 0.75, 0.14),
    ],
    [],
  )

  useFrame((state) => {
    if (!mesh.current) return
    const cycle = 9
    const t = (state.clock.elapsedTime % cycle) / cycle
    const seg = t * waypoints.length
    const i = Math.floor(seg) % waypoints.length
    const next = (i + 1) % waypoints.length
    // ease within each hop, then hold briefly at the destination
    const local = Math.min(1, (seg - Math.floor(seg)) * 1.6)
    const eased = local * local * (3 - 2 * local)
    mesh.current.position.lerpVectors(waypoints[i], waypoints[next], eased)
    if (ring.current) {
      ring.current.position.copy(mesh.current.position)
      const click = local > 0.92 ? (local - 0.92) / 0.08 : 0
      ring.current.scale.setScalar(0.12 + click * 0.5)
      ring.current.material.opacity = click > 0 ? (1 - click) * 0.8 : 0
    }
  })

  return (
    <group>
      <mesh ref={mesh} raycast={() => null}>
        <sphereGeometry args={[0.075, 14, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={ring} rotation={[0, 0, 0]} raycast={() => null}>
        <ringGeometry args={[0.7, 0.9, 28]} />
        <meshBasicMaterial color={TONES.cyan} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

/** Extracted values streaming out of the window toward the dashboard. */
function DataStream({ count = 16 }) {
  const group = useRef()
  const seeds = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        offset: i / count,
        y: -H / 2 + 0.4 + Math.random() * 1.2,
        z: (Math.random() - 0.5) * 0.6,
      })),
    [count],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const s = seeds[i]
      const p = (t * 0.22 + s.offset) % 1
      child.position.x = W / 2 - 1.15 + p * 4.2
      child.position.y = s.y + p * 1.6
      child.position.z = s.z
      child.material.opacity = Math.sin(p * Math.PI) * 0.8
      child.scale.setScalar(0.5 + Math.sin(p * Math.PI) * 0.6)
    })
  })

  return (
    <group ref={group}>
      {seeds.map((_, i) => (
        <mesh key={i} raycast={() => null}>
          <boxGeometry args={[0.16, 0.05, 0.05]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? TONES.cyan : TONES.blue}
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

/** OCR read-out: a bracketed frame that scans and resolves. */
function OcrProbe() {
  const group = useRef()
  const bar = useRef()

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.position.set(-W / 2 - 1.5, -H / 2 + 0.6 + Math.sin(t * 0.5) * 0.15, 0.4)
    group.current.rotation.y = 0.4 + Math.sin(t * 0.3) * 0.1
    if (bar.current) {
      const p = (t * 0.5) % 1
      bar.current.position.y = 0.35 - p * 0.7
      bar.current.material.opacity = Math.sin(p * Math.PI) * 0.7
    }
  })

  return (
    <group ref={group}>
      <mesh raycast={() => null}>
        <planeGeometry args={[1.5, 0.85]} />
        <meshBasicMaterial color="#0b1220" transparent opacity={0.85} />
      </mesh>
      <Line
        points={[
          [-0.75, -0.425, 0.01],
          [0.75, -0.425, 0.01],
          [0.75, 0.425, 0.01],
          [-0.75, 0.425, 0.01],
          [-0.75, -0.425, 0.01],
        ]}
        color={TONES.magenta}
        lineWidth={1.3}
        transparent
        opacity={0.8}
        raycast={() => null}
      />
      <mesh ref={bar} position={[0, 0, 0.02]} raycast={() => null}>
        <planeGeometry args={[1.42, 0.04]} />
        <meshBasicMaterial color={TONES.magenta} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <Html center distanceFactor={10} position={[0, -0.62, 0]} zIndexRange={[25, 0]} wrapperClass="select-none">
        <div
          className="whitespace-nowrap text-center"
          style={{ pointerEvents: 'none', textShadow: '0 2px 10px rgba(0,0,0,0.95)' }}
        >
          <div className="font-display text-[11px] font-bold text-white">OCR</div>
          <div className="font-mono text-[9px] tracking-tight text-fuchsia-300">PaddleOCR · EasyOCR</div>
        </div>
      </Html>
      <Halo color={TONES.magenta} scale={3.2} opacity={0.35} />
    </group>
  )
}

export default function ScrapingScene({ tier = 'full' }) {
  return (
    <>
      <Lighting intensity={0.85} />
      <CameraRig strength={tier === 'light' ? 0.2 : 0.75} />
      <group position={[0.4, 0, 0]}>
        <BrowserWindow />
        <AutomationCursor />
        <DataStream count={tier === 'light' ? 8 : 18} />
      </group>
      {tier !== 'light' && <OcrProbe />}
      <Particles count={tier === 'light' ? 50 : 150} radius={11} color="#60a5fa" size={0.04} speed={0.01} />
      <fog attach="fog" args={['#050505', 11, 26]} />
    </>
  )
}
