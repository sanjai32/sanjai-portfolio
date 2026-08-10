import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import { CameraRig, Halo, Lighting, Particles, SceneFog, TONES, useScenePalette } from './primitives'

/*
 * The court automation run, drawn as what it actually does.
 *
 * The previous version of this scene was a single generic browser window — it
 * would have suited any scraper. This one shows the parts specific to this
 * platform: four court portals cycled through one at a time, a CAPTCHA being
 * resolved by OCR, and a structured case record assembling itself from the
 * fields the portals are searched by.
 *
 * Everything is abstract by design. No court page layout or content is
 * reproduced — the portals are unlabelled blocks and the record shows field
 * names only.
 */

const COURTS = [
  { short: 'Calcutta', sub: '4 benches' },
  { short: 'Madras', sub: '2 benches' },
  { short: 'Karnataka', sub: 'single portal' },
  { short: 'Bombay', sub: 'single portal' },
]

const FIELDS = ['Case No.', 'Filing No.', 'CNR']

const CYCLE = 12 // seconds for one full pass over the four courts

/** Which court is being worked on right now, and how far into its run we are. */
function usePhase() {
  return useMemo(
    () => (t) => {
      const p = (t % CYCLE) / CYCLE
      const index = Math.min(COURTS.length - 1, Math.floor(p * COURTS.length))
      const local = p * COURTS.length - index
      return { index, local }
    },
    [],
  )
}

/* ------------------------------------------------------------------ *
 * The four court portals, arranged in an arc behind the browser
 * ------------------------------------------------------------------ */
function PortalArc({ phase }) {
  const { labelShadow } = useScenePalette()
  const group = useRef()
  const refs = useRef([])

  const placed = useMemo(
    () =>
      COURTS.map((court, i) => {
        const spread = 1.05
        const angle = (i - (COURTS.length - 1) / 2) * (spread / COURTS.length) * 2
        return {
          ...court,
          angle,
          pos: [Math.sin(angle) * 5.6, 1.75, -1.6 - Math.cos(angle) * 1.4],
        }
      }),
    [],
  )

  useFrame((state) => {
    const { index } = phase(state.clock.elapsedTime)
    refs.current.forEach((node, i) => {
      if (!node) return
      const active = i === index
      // the active portal steps forward and brightens; the rest recede
      const targetZ = placed[i].pos[2] + (active ? 0.7 : 0)
      const targetScale = active ? 1.12 : 0.9
      node.position.z += (targetZ - node.position.z) * 0.06
      const s = node.scale.x + (targetScale - node.scale.x) * 0.08
      node.scale.setScalar(s)
    })
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.05
  })

  return (
    <group ref={group}>
      {placed.map((court, i) => (
        <group key={court.short} ref={(el) => (refs.current[i] = el)} position={court.pos} rotation={[0, -court.angle, 0]}>
          {/* portal plate */}
          <mesh raycast={() => null}>
            <planeGeometry args={[1.55, 1.05]} />
            <meshStandardMaterial color="#080e18" roughness={0.6} metalness={0.3} transparent opacity={0.92} />
          </mesh>
          <Line
            points={[
              [-0.775, -0.525, 0.006],
              [0.775, -0.525, 0.006],
              [0.775, 0.525, 0.006],
              [-0.775, 0.525, 0.006],
              [-0.775, -0.525, 0.006],
            ]}
            color={TONES.blue}
            lineWidth={1.2}
            transparent
            opacity={0.55}
            raycast={() => null}
          />

          {/* three pillars — a courthouse read, without any real emblem */}
          {[-0.28, 0, 0.28].map((x) => (
            <mesh key={x} position={[x, -0.06, 0.01]} raycast={() => null}>
              <planeGeometry args={[0.075, 0.42]} />
              <meshBasicMaterial color={TONES.blue} transparent opacity={0.35} />
            </mesh>
          ))}
          <mesh position={[0, 0.2, 0.01]} raycast={() => null}>
            <planeGeometry args={[0.86, 0.055]} />
            <meshBasicMaterial color={TONES.blue} transparent opacity={0.5} />
          </mesh>

          <Html center distanceFactor={11} position={[0, -0.74, 0]} zIndexRange={[22, 0]} wrapperClass="select-none">
            <div className="whitespace-nowrap text-center" style={{ pointerEvents: 'none', textShadow: labelShadow }}>
              <div className="font-display text-[11px] font-bold text-fg/90">{court.short}</div>
              <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-acc-blue/80">{court.sub}</div>
            </div>
          </Html>
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * The browser the automation drives
 * ------------------------------------------------------------------ */
const W = 4.0
const H = 2.6

function BrowserWindow({ phase }) {
  const { labelShadow } = useScenePalette()
  const group = useRef()
  const flash = useRef()

  const rows = useMemo(
    () => Array.from({ length: 4 }).map((_, i) => ({ y: H / 2 - 0.95 - i * 0.32, w: 1.1 + Math.abs(Math.sin(i * 1.9)) * 1.7 })),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = -0.3 + Math.sin(t * 0.25) * 0.06
      group.current.rotation.x = Math.sin(t * 0.2) * 0.04
      group.current.position.y = -0.55 + Math.sin(t * 0.45) * 0.07
    }
    // a page-load flash each time the run moves to the next court
    if (flash.current) {
      const { local } = phase(t)
      flash.current.material.opacity = local < 0.12 ? (1 - local / 0.12) * 0.3 : 0
    }
  })

  return (
    <group ref={group} position={[0, -0.55, 0.6]}>
      <mesh raycast={() => null}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#070c15" roughness={0.55} metalness={0.35} transparent opacity={0.96} />
      </mesh>
      <mesh ref={flash} position={[0, 0, 0.006]} raycast={() => null}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial color={TONES.cyan} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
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
        lineWidth={1.5}
        transparent
        opacity={0.7}
        raycast={() => null}
      />

      {/* chrome */}
      <mesh position={[0, H / 2 - 0.19, 0.012]} raycast={() => null}>
        <planeGeometry args={[W - 0.04, 0.36]} />
        <meshBasicMaterial color="#101827" transparent opacity={0.95} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-W / 2 + 0.24 + i * 0.19, H / 2 - 0.19, 0.02]} raycast={() => null}>
          <circleGeometry args={[0.05, 12]} />
          <meshBasicMaterial color={['#ef4444', '#f59e0b', '#22c55e'][i]} transparent opacity={0.65} />
        </mesh>
      ))}
      <mesh position={[0.35, H / 2 - 0.19, 0.02]} raycast={() => null}>
        <planeGeometry args={[2.5, 0.17]} />
        <meshBasicMaterial color="#1c2637" />
      </mesh>

      {/* abstract page body */}
      {rows.map((r, i) => (
        <mesh key={i} position={[-W / 2 + 0.32 + r.w / 2, r.y, 0.015]} raycast={() => null}>
          <planeGeometry args={[r.w, 0.09]} />
          <meshBasicMaterial color={i === 0 ? TONES.cyan : '#475569'} transparent opacity={i === 0 ? 0.7 : 0.4} />
        </mesh>
      ))}

      {/* the search form the automation fills */}
      <mesh position={[W / 2 - 1.0, -H / 2 + 0.55, 0.015]} raycast={() => null}>
        <planeGeometry args={[1.5, 0.62]} />
        <meshBasicMaterial color={TONES.cyan} transparent opacity={0.09} />
      </mesh>
      <Line
        points={[
          [W / 2 - 1.75, -H / 2 + 0.24, 0.02],
          [W / 2 - 0.25, -H / 2 + 0.24, 0.02],
          [W / 2 - 0.25, -H / 2 + 0.86, 0.02],
          [W / 2 - 1.75, -H / 2 + 0.86, 0.02],
          [W / 2 - 1.75, -H / 2 + 0.24, 0.02],
        ]}
        color={TONES.cyan}
        lineWidth={1.3}
        transparent
        opacity={0.8}
        raycast={() => null}
      />
      <Html center distanceFactor={11} position={[W / 2 - 1.0, -H / 2 + 0.55, 0.06]} zIndexRange={[24, 0]} wrapperClass="select-none">
        <div
          className="whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.16em] text-acc-cyan"
          style={{ pointerEvents: 'none', textShadow: labelShadow }}
        >
          case search
        </div>
      </Html>

      <Halo color={TONES.blue} scale={4.6} opacity={0.14} />
    </group>
  )
}

/** The automated cursor: address bar → page → search field, then submit. */
function AutomationCursor() {
  const dot = useRef()
  const ring = useRef()

  const waypoints = useMemo(
    () => [
      new THREE.Vector3(0.35, H / 2 - 0.19, 0.12),
      new THREE.Vector3(-0.9, H / 2 - 1.27, 0.12),
      new THREE.Vector3(W / 2 - 1.0, -H / 2 + 0.55, 0.12),
      new THREE.Vector3(W / 2 - 1.0, -H / 2 + 0.3, 0.12),
    ],
    [],
  )

  useFrame((state) => {
    if (!dot.current) return
    const seg = ((state.clock.elapsedTime * 0.55) % waypoints.length)
    const i = Math.floor(seg)
    const next = (i + 1) % waypoints.length
    const local = Math.min(1, (seg - i) * 1.7)
    const eased = local * local * (3 - 2 * local)
    dot.current.position.lerpVectors(waypoints[i], waypoints[next], eased)
    if (ring.current) {
      ring.current.position.copy(dot.current.position)
      const click = local > 0.9 ? (local - 0.9) / 0.1 : 0
      ring.current.scale.setScalar(0.1 + click * 0.42)
      ring.current.material.opacity = click > 0 ? (1 - click) * 0.85 : 0
    }
  })

  return (
    <group position={[0, -0.55, 0.6]}>
      <mesh ref={dot} raycast={() => null}>
        <sphereGeometry args={[0.062, 12, 10]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={ring} raycast={() => null}>
        <ringGeometry args={[0.7, 0.92, 24]} />
        <meshBasicMaterial color={TONES.cyan} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  )
}

/**
 * The CAPTCHA gate: scrambled glyph blocks, a scanning bar, and a solved state
 * once OCR has read it. This is the step that makes the whole run possible.
 */
function CaptchaGate({ phase }) {
  const { labelShadow } = useScenePalette()
  const group = useRef()
  const bar = useRef()
  const solved = useRef()

  const glyphs = useMemo(
    () => Array.from({ length: 5 }).map((_, i) => ({ x: -0.42 + i * 0.21, h: 0.16 + Math.abs(Math.sin(i * 2.3)) * 0.12, r: (i % 2 ? 1 : -1) * 0.18 })),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const { local } = phase(t)
    if (group.current) {
      group.current.position.set(-4.3, -0.9 + Math.sin(t * 0.5) * 0.1, 0.9)
      group.current.rotation.y = 0.45 + Math.sin(t * 0.3) * 0.08
    }
    // scans during the first half of each court's run, then reads as solved
    if (bar.current) {
      const scanning = local < 0.5
      const p = scanning ? (local / 0.5) : 0
      bar.current.visible = scanning
      bar.current.position.y = 0.3 - p * 0.6
      bar.current.material.opacity = Math.sin(p * Math.PI) * 0.8
    }
    if (solved.current) {
      solved.current.material.opacity = local >= 0.5 ? 0.55 : 0
    }
  })

  return (
    <group ref={group}>
      <mesh raycast={() => null}>
        <planeGeometry args={[1.3, 0.72]} />
        <meshStandardMaterial color="#0c0a14" roughness={0.6} metalness={0.2} transparent opacity={0.92} />
      </mesh>
      <Line
        points={[
          [-0.65, -0.36, 0.008],
          [0.65, -0.36, 0.008],
          [0.65, 0.36, 0.008],
          [-0.65, 0.36, 0.008],
          [-0.65, -0.36, 0.008],
        ]}
        color={TONES.magenta}
        lineWidth={1.3}
        transparent
        opacity={0.85}
        raycast={() => null}
      />

      {/* scrambled glyph blocks */}
      {glyphs.map((g, i) => (
        <mesh key={i} position={[g.x, 0, 0.014]} rotation={[0, 0, g.r]} raycast={() => null}>
          <planeGeometry args={[0.11, g.h]} />
          <meshBasicMaterial color="#e9d5ff" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* scan bar */}
      <mesh ref={bar} position={[0, 0, 0.02]} raycast={() => null}>
        <planeGeometry args={[1.24, 0.035]} />
        <meshBasicMaterial color={TONES.magenta} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* solved wash */}
      <mesh ref={solved} position={[0, 0, 0.018]} raycast={() => null}>
        <planeGeometry args={[1.28, 0.7]} />
        <meshBasicMaterial color="#22c55e" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <Html center distanceFactor={11} position={[0, -0.56, 0]} zIndexRange={[22, 0]} wrapperClass="select-none">
        <div className="whitespace-nowrap text-center" style={{ pointerEvents: 'none', textShadow: labelShadow }}>
          <div className="font-display text-[11px] font-bold text-fg">CAPTCHA → OCR</div>
          <div className="font-mono text-[8px] tracking-tight text-acc-magenta">PaddleOCR · EasyOCR</div>
        </div>
      </Html>
      <Halo color={TONES.magenta} scale={2.6} opacity={0.3} />
    </group>
  )
}

/**
 * The structured case record the run produces. Field labels only — the values
 * are abstract bars, so nothing resembling real case data is shown.
 */
function CaseRecord({ phase }) {
  const { labelShadow } = useScenePalette()
  const group = useRef()
  const fills = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const { local } = phase(t)
    if (group.current) {
      group.current.position.set(4.25, -0.55 + Math.sin(t * 0.42) * 0.09, 0.8)
      group.current.rotation.y = -0.45 + Math.sin(t * 0.28) * 0.07
    }
    // fields populate one after another, in the back half of each run
    fills.current.forEach((mesh, i) => {
      if (!mesh) return
      const start = 0.5 + i * 0.13
      const p = THREE.MathUtils.clamp((local - start) / 0.12, 0, 1)
      mesh.scale.x = p
      mesh.material.opacity = p * 0.8
    })
  })

  return (
    <group ref={group}>
      <mesh raycast={() => null}>
        <planeGeometry args={[1.75, 1.35]} />
        <meshStandardMaterial color="#07121a" roughness={0.6} metalness={0.25} transparent opacity={0.94} />
      </mesh>
      <Line
        points={[
          [-0.875, -0.675, 0.008],
          [0.875, -0.675, 0.008],
          [0.875, 0.675, 0.008],
          [-0.875, 0.675, 0.008],
          [-0.875, -0.675, 0.008],
        ]}
        color={TONES.cyan}
        lineWidth={1.4}
        transparent
        opacity={0.8}
        raycast={() => null}
      />

      {FIELDS.map((field, i) => {
        const y = 0.34 - i * 0.34
        return (
          <group key={field} position={[0, y, 0.014]}>
            {/* the field's value, filling left to right as it is extracted */}
            <mesh
              ref={(el) => (fills.current[i] = el)}
              position={[-0.7, -0.09, 0]}
              scale={[0, 1, 1]}
              raycast={() => null}
            >
              <planeGeometry args={[1.4, 0.055]} />
              <meshBasicMaterial color={TONES.cyan} transparent opacity={0} />
            </mesh>
            <Html
              center
              distanceFactor={11}
              position={[-0.42, 0.05, 0.02]}
              zIndexRange={[22, 0]}
              wrapperClass="select-none"
            >
              <div
                className="whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.14em] text-faint"
                style={{ pointerEvents: 'none' }}
              >
                {field}
              </div>
            </Html>
          </group>
        )
      })}

      <Html center distanceFactor={11} position={[0, -0.86, 0]} zIndexRange={[22, 0]} wrapperClass="select-none">
        <div
          className="whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.16em] text-acc-cyan"
          style={{ pointerEvents: 'none', textShadow: labelShadow }}
        >
          case record
        </div>
      </Html>
      <Halo color={TONES.cyan} scale={3} opacity={0.22} />
    </group>
  )
}

/** Extracted values streaming from the browser into the record. */
function DataStream({ count = 14 }) {
  const group = useRef()
  const seeds = useMemo(
    () => Array.from({ length: count }).map((_, i) => ({ offset: i / count, y: (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 0.4 })),
    [count],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const s = seeds[i]
      const p = (t * 0.3 + s.offset) % 1
      child.position.set(1.9 + p * 2.2, -0.6 + s.y + Math.sin(p * Math.PI) * 0.25, 0.7 + s.z)
      child.material.opacity = Math.sin(p * Math.PI) * 0.85
      child.scale.setScalar(0.6 + Math.sin(p * Math.PI) * 0.5)
    })
  })

  return (
    <group ref={group}>
      {seeds.map((_, i) => (
        <mesh key={i} raycast={() => null}>
          <boxGeometry args={[0.15, 0.045, 0.045]} />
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

export default function CourtScene({ tier = 'full' }) {
  const phase = usePhase()

  return (
    <>
      <Lighting intensity={0.85} />
      <CameraRig strength={tier === 'light' ? 0.2 : 0.6} />

      <PortalArc phase={phase} />
      <BrowserWindow phase={phase} />
      <AutomationCursor />
      {tier !== 'light' && <CaptchaGate phase={phase} />}
      <CaseRecord phase={phase} />
      <DataStream count={tier === 'light' ? 7 : 14} />

      <Particles count={tier === 'light' ? 50 : 140} radius={12} size={0.035} speed={0.008} />
      <SceneFog near={12} far={28} />
    </>
  )
}
