import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import { CameraRig, Halo, Lighting, Particles, TONES } from './primitives'

/**
 * An abstract "system" object for the About section: three nested shells —
 * data, logic and interface — with a bus of light running between them.
 */
function SystemCore({ tier }) {
  const group = useRef()
  const inner = useRef()
  const mid = useRef()
  const outer = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.15) * 0.3 + state.pointer.x * 0.25
      group.current.rotation.x = 0.15 - state.pointer.y * 0.12
      group.current.position.y = Math.sin(t * 0.45) * 0.16
    }
    if (inner.current) {
      inner.current.rotation.x += delta * 0.24
      inner.current.rotation.y += delta * 0.3
    }
    if (mid.current) {
      mid.current.rotation.y -= delta * 0.16
      mid.current.rotation.z += delta * 0.09
    }
    if (outer.current) {
      outer.current.rotation.y += delta * 0.08
      outer.current.rotation.x -= delta * 0.05
    }
  })

  return (
    <group ref={group}>
      {/* data core */}
      <mesh ref={inner} raycast={() => null}>
        <torusKnotGeometry args={[0.78, 0.24, tier === 'light' ? 90 : 160, 16]} />
        <meshStandardMaterial
          color="#0b4a63"
          emissive="#0891b2"
          emissiveIntensity={0.6}
          roughness={0.24}
          metalness={0.92}
        />
      </mesh>

      {/* logic shell */}
      <mesh ref={mid} raycast={() => null}>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial color={TONES.blue} wireframe transparent opacity={0.28} />
      </mesh>

      {/* interface shell */}
      <mesh ref={outer} raycast={() => null}>
        <icosahedronGeometry args={[2.65, 0]} />
        <meshBasicMaterial color={TONES.violet} wireframe transparent opacity={0.17} />
      </mesh>

      <Halo color={TONES.cyan} scale={7.5} opacity={0.32} />
      <pointLight color={TONES.cyan} intensity={16} distance={10} decay={2} />
    </group>
  )
}

/** Rings of light circling the object like signal buses. */
function Buses({ tier }) {
  const refs = [useRef(), useRef(), useRef()]

  const rings = useMemo(
    () => [
      { r: 3.3, tilt: [Math.PI / 2.2, 0, 0.2], color: TONES.cyan, speed: 0.22 },
      { r: 3.9, tilt: [Math.PI / 1.7, 0.4, 0], color: TONES.violet, speed: -0.16 },
      { r: 4.5, tilt: [Math.PI / 2.6, -0.5, 0.35], color: TONES.blue, speed: 0.11 },
    ],
    [],
  )

  useFrame((state, delta) => {
    refs.forEach((ref, i) => {
      if (ref.current) ref.current.rotation.z += delta * rings[i].speed
    })
  })

  return (
    <group>
      {rings.map((ring, i) => (
        <group key={i} rotation={ring.tilt}>
          <mesh ref={refs[i]} raycast={() => null}>
            <torusGeometry args={[ring.r, 0.008, 6, tier === 'light' ? 64 : 120]} />
            <meshBasicMaterial color={ring.color} transparent opacity={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** Orbiting satellites standing in for the layers of a real application. */
function Satellites({ tier }) {
  const group = useRef()
  const labels = useMemo(
    () => [
      { color: TONES.cyan, r: 3.3, y: 0.6, speed: 0.3, size: 0.16 },
      { color: TONES.blue, r: 3.9, y: -0.9, speed: -0.22, size: 0.13 },
      { color: TONES.violet, r: 4.4, y: 1.3, speed: 0.17, size: 0.15 },
      { color: TONES.magenta, r: 3.6, y: -1.5, speed: -0.27, size: 0.12 },
    ],
    [],
  )

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const s = labels[i]
      const angle = t * s.speed + i * 1.7
      child.position.set(Math.cos(angle) * s.r, s.y + Math.sin(t * 0.6 + i) * 0.2, Math.sin(angle) * s.r)
    })
  })

  if (tier === 'light') return null

  return (
    <group ref={group}>
      {labels.map((s, i) => (
        <mesh key={i} raycast={() => null}>
          <octahedronGeometry args={[s.size, 0]} />
          <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={1.4} metalness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

export default function AboutObject({ tier = 'full' }) {
  return (
    <>
      <Lighting intensity={0.85} />
      <CameraRig strength={tier === 'light' ? 0.15 : 0.5} />
      <SystemCore tier={tier} />
      <Buses tier={tier} />
      <Satellites tier={tier} />
      <Particles count={tier === 'light' ? 50 : 160} radius={9} color="#93c5fd" size={0.04} speed={0.014} />
      <fog attach="fog" args={['#050505', 10, 22]} />
    </>
  )
}
