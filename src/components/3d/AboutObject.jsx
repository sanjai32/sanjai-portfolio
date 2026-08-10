import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import { CameraRig, GlowNode, Halo, Lighting, Particles, SceneFog, TONES, toneColor } from './primitives'
import { aboutArchitecture } from '../../data/stack'

/*
 * A morphing core with the application's layers orbiting it.
 *
 * Built from the same materials as every other scene on the site — dark faceted
 * bodies with bright wireframe overlays, halos, dashed edges with travelling
 * pulses, and GlowNode for the labelled satellites. The animation is the core
 * itself: it shrinks, changes form and grows back on a loop, so the object is in
 * constant motion without inventing a new visual language for this one section.
 */

const CORE_FORMS = ['icosahedron', 'octahedron', 'dodecahedron', 'torus']
const FORM_HOLD = 3.8 // seconds each form holds

/** Geometry for the core's current form, at a shared radius. */
function CoreGeometry({ form, radius = 0.95 }) {
  switch (form) {
    case 'octahedron':
      return <octahedronGeometry args={[radius * 1.15, 0]} />
    case 'dodecahedron':
      return <dodecahedronGeometry args={[radius, 0]} />
    case 'torus':
      return <torusKnotGeometry args={[radius * 0.62, radius * 0.24, 96, 14]} />
    case 'icosahedron':
    default:
      return <icosahedronGeometry args={[radius, 1]} />
  }
}

/**
 * The core. Shrinks, swaps form at the pinch, then grows back — so the change
 * reads as a transformation rather than a cut.
 */
function Core() {
  const body = useRef()
  const overlay = useRef()
  const shell = useRef()
  const [form, setForm] = useState(0)
  const swapped = useRef(false)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const phase = (t % FORM_HOLD) / FORM_HOLD

    // a pinch in the last fifth of each hold
    const pinch = phase > 0.8 ? Math.sin(((phase - 0.8) / 0.2) * Math.PI) : 0
    const scale = 1 - pinch * 0.55

    if (phase > 0.9 && !swapped.current) {
      swapped.current = true
      setForm((f) => (f + 1) % CORE_FORMS.length)
    }
    if (phase < 0.5) swapped.current = false

    for (const ref of [body, overlay]) {
      if (ref.current) {
        ref.current.scale.setScalar(scale)
        ref.current.rotation.y += delta * 0.32
        ref.current.rotation.x += delta * 0.13
      }
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.16
      shell.current.rotation.z += delta * 0.06
    }
  })

  const current = CORE_FORMS[form]

  return (
    <group>
      {/* dark faceted body — the same treatment as the hero core */}
      <mesh ref={body} raycast={() => null}>
        <CoreGeometry form={current} />
        <meshStandardMaterial
          color="#06283a"
          emissive="#0e7490"
          emissiveIntensity={0.38}
          roughness={0.3}
          metalness={0.95}
          flatShading
        />
      </mesh>

      {/* bright wireframe over the body */}
      <mesh ref={overlay} scale={1.02} raycast={() => null}>
        <CoreGeometry form={current} />
        <meshBasicMaterial color={TONES.cyan} wireframe transparent opacity={0.55} />
      </mesh>

      {/* outer cage, independent of the morph */}
      <mesh ref={shell} raycast={() => null}>
        <icosahedronGeometry args={[1.72, 1]} />
        <meshBasicMaterial color={TONES.cyan} wireframe transparent opacity={0.13} />
      </mesh>

      <Halo color={TONES.cyan} scale={6} opacity={0.3} />
      <pointLight color={TONES.cyan} intensity={20} distance={13} decay={2} />
    </group>
  )
}

/** The layers, orbiting the core on a tilted ring. */
function Satellites() {
  const orbit = useRef()
  const [hovered, setHovered] = useState(null)

  const nodes = aboutArchitecture.nodes
  const placed = useMemo(() => {
    const radius = 3.05
    return nodes.map((node, i) => {
      const angle = (i / nodes.length) * Math.PI * 2
      return {
        ...node,
        // A true circle, not a flattened one. Compressing y bunches nodes
        // horizontally near the top and bottom of the ring, which is what made
        // neighbouring labels collide.
        pos: [Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sin(angle * 2) * 0.7],
      }
    })
  }, [nodes])

  useFrame((state, delta) => {
    if (!orbit.current) return
    orbit.current.rotation.z += delta * (hovered ? 0.015 : 0.07)
  })

  return (
    <group ref={orbit}>
      {placed.map((node, i) => (
        <group key={node.id}>
          <Line
            points={[[0, 0, 0], node.pos]}
            color={toneColor(node.tone)}
            lineWidth={hovered === node.id ? 2.2 : 1.2}
            transparent
            opacity={hovered ? (hovered === node.id ? 0.9 : 0.08) : 0.35}
            dashed
            dashSize={0.28}
            gapSize={0.2}
            raycast={() => null}
          />
          <GlowNode
            index={i}
            node={node}
            scale={0.46}
            active={hovered === node.id}
            dimmed={Boolean(hovered) && hovered !== node.id}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
            labelDistance={9}
          />
        </group>
      ))}
    </group>
  )
}

function Scene() {
  const group = useRef()

  useFrame((state, delta) => {
    if (!group.current) return
    const targetY = state.pointer.x * 0.22
    const targetX = -state.pointer.y * 0.12
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 2.5)
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 2.5)
  })

  return (
    <group ref={group}>
      <Core />
      <Satellites />
    </group>
  )
}

export default function AboutObject({ tier = 'full' }) {
  return (
    <>
      <Lighting intensity={0.9} />
      <CameraRig strength={tier === 'light' ? 0.15 : 0.5} />
      <Scene />
      <Particles count={tier === 'light' ? 50 : 150} radius={11} size={0.04} speed={0.01} />
      <SceneFog near={12} far={26} />
    </>
  )
}
