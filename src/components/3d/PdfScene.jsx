import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import { CameraRig, Halo, Lighting, Particles, SceneFog, TONES, useScenePalette } from './primitives'

const PAGE_W = 2.05
const PAGE_H = 2.75

/** One sheet in the stack, with faint "text" ruling so it reads as a document. */
function Page({ index, total, spreadRef, tone }) {
  const group = useRef()
  const restY = useMemo(() => (index - (total - 1) / 2) * 0.06, [index, total])

  const lines = useMemo(() => {
    const rows = []
    for (let i = 0; i < 7; i++) {
      const w = i === 0 ? 0.9 : 0.55 + Math.abs(Math.sin(index * 2.3 + i)) * 0.75
      rows.push({ y: PAGE_H / 2 - 0.42 - i * 0.28, w: Math.min(w, 1.45) })
    }
    return rows
  }, [index])

  useFrame((state, delta) => {
    if (!group.current) return
    const spread = spreadRef.current
    const t = state.clock.elapsedTime
    const offset = index - (total - 1) / 2

    // collapsed: a tight stack. spread: fanned into inspectable layers.
    const targetZ = offset * (0.055 + spread * 0.78)
    const targetY = restY + spread * offset * 0.34 + Math.sin(t * 0.6 + index) * 0.035 * spread
    const targetX = spread * offset * 0.2
    const targetRotY = spread * (0.16 + offset * 0.035)
    const targetRotX = -spread * 0.13

    group.current.position.z += (targetZ - group.current.position.z) * Math.min(1, delta * 5)
    group.current.position.y += (targetY - group.current.position.y) * Math.min(1, delta * 5)
    group.current.position.x += (targetX - group.current.position.x) * Math.min(1, delta * 5)
    group.current.rotation.y += (targetRotY - group.current.rotation.y) * Math.min(1, delta * 5)
    group.current.rotation.x += (targetRotX - group.current.rotation.x) * Math.min(1, delta * 5)
  })

  return (
    <group ref={group}>
      <mesh raycast={() => null}>
        <planeGeometry args={[PAGE_W, PAGE_H]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive={tone}
          emissiveIntensity={0.12}
          roughness={0.62}
          metalness={0.25}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* page edge */}
      <Line
        points={[
          [-PAGE_W / 2, -PAGE_H / 2, 0.002],
          [PAGE_W / 2, -PAGE_H / 2, 0.002],
          [PAGE_W / 2, PAGE_H / 2, 0.002],
          [-PAGE_W / 2, PAGE_H / 2, 0.002],
          [-PAGE_W / 2, -PAGE_H / 2, 0.002],
        ]}
        color={tone}
        lineWidth={1}
        transparent
        opacity={0.5}
        raycast={() => null}
      />

      {/* abstract text ruling */}
      {lines.map((l, i) => (
        <mesh key={i} position={[-PAGE_W / 2 + 0.28 + l.w / 2, l.y, 0.004]} raycast={() => null}>
          <planeGeometry args={[l.w, i === 0 ? 0.085 : 0.045]} />
          <meshBasicMaterial color={i === 0 ? tone : '#64748b'} transparent opacity={i === 0 ? 0.75 : 0.35} />
        </mesh>
      ))}
    </group>
  )
}

/** Engine chips orbiting the stack — hover for what each library does. */
function EngineRing({ engines, spreadRef, radius = 4.1 }) {
  const { labelShadow } = useScenePalette()
  const ring = useRef()
  const [hovered, setHovered] = useState(null)

  const placed = useMemo(
    () =>
      engines.map((e, i) => {
        const angle = (i / engines.length) * Math.PI * 2
        return {
          ...e,
          angle,
          color: [TONES.violet, TONES.cyan, TONES.blue, TONES.magenta][i % 4],
          y: Math.sin(angle * 3) * 0.9,
        }
      }),
    [engines],
  )

  useFrame((state, delta) => {
    if (!ring.current) return
    ring.current.rotation.y += delta * (hovered ? 0.015 : 0.09)
    // the ring widens as the stack fans out
    const target = 1 + spreadRef.current * 0.18
    ring.current.scale.lerp(new THREE.Vector3(target, target, target), 0.08)
  })

  return (
    <group ref={ring}>
      {placed.map((engine) => {
        const active = hovered === engine.name
        const pos = [Math.cos(engine.angle) * radius, engine.y, Math.sin(engine.angle) * radius]
        return (
          <group key={engine.name} position={pos}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation()
                setHovered(engine.name)
              }}
              onPointerOut={(e) => {
                e.stopPropagation()
                setHovered(null)
              }}
              scale={active ? 1.4 : 1}
            >
              <octahedronGeometry args={[0.3, 0]} />
              <meshStandardMaterial
                color={engine.color}
                emissive={engine.color}
                emissiveIntensity={active ? 1.7 : 0.6}
                roughness={0.25}
                metalness={0.7}
                transparent
                opacity={hovered && !active ? 0.35 : 1}
              />
            </mesh>

            <Halo color={engine.color} scale={active ? 2.2 : 1.4} opacity={active ? 0.7 : 0.3} />

            <Html center distanceFactor={10} position={[0, -0.55, 0]} zIndexRange={[25, 0]} wrapperClass="select-none">
              <div
                className="whitespace-nowrap font-mono text-[10px] font-semibold tracking-tight"
                style={{
                  color: active ? '#fff' : '#94a3b8',
                  opacity: hovered && !active ? 0.3 : 1,
                  textShadow: labelShadow,
                  pointerEvents: 'none',
                }}
              >
                {engine.name}
              </div>
            </Html>

            {active && (
              <Html center distanceFactor={10} position={[0, 1.0, 0]} zIndexRange={[45, 0]} wrapperClass="select-none">
                <div
                  className="w-[230px] rounded-xl border border-line/15 bg-elev/95 p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,1)] backdrop-blur-xl"
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="font-display text-xs font-bold text-fg">{engine.name}</div>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted">{engine.role}</p>
                </div>
              </Html>
            )}
          </group>
        )
      })}
    </group>
  )
}

/** A scan bar sweeping the stack — the "processing" cue. */
function ScanBeam() {
  const mesh = useRef()
  useFrame((state) => {
    if (!mesh.current) return
    const t = (state.clock.elapsedTime * 0.35) % 1
    mesh.current.position.y = THREE.MathUtils.lerp(PAGE_H / 2 + 0.3, -PAGE_H / 2 - 0.3, t)
    mesh.current.material.opacity = Math.sin(t * Math.PI) * 0.5
  })
  return (
    <mesh ref={mesh} raycast={() => null}>
      <planeGeometry args={[PAGE_W * 1.5, 0.045]} />
      <meshBasicMaterial color={TONES.cyan} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

export default function PdfScene({ engines = [], spreadRef, tier = 'full' }) {
  // Each page is a large translucent plane; stacked, they are almost pure
  // overdraw, so the count is the main quality/cost dial in this scene.
  const pageCount = tier === 'light' ? 4 : 7
  const fallbackRef = useRef(0)
  const ref = spreadRef ?? fallbackRef

  return (
    <>
      <Lighting intensity={0.9} />
      <CameraRig strength={tier === 'light' ? 0.2 : 0.7} />
      <group rotation={[0, -0.25, 0]}>
        {Array.from({ length: pageCount }).map((_, i) => (
          <Page
            key={i}
            index={i}
            total={pageCount}
            spreadRef={ref}
            tone={[TONES.cyan, TONES.blue, TONES.violet][i % 3]}
          />
        ))}
        <ScanBeam />
      </group>
      <EngineRing engines={engines.slice(0, tier === 'light' ? 7 : 10)} spreadRef={ref} radius={tier === 'light' ? 3.6 : 4.2} />
      <Particles count={tier === 'light' ? 60 : 180} radius={10} size={0.04} speed={0.012} />
      <SceneFog near={11} far={24} />
    </>
  )
}
