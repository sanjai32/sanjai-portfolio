import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import { CameraRig, Halo, Lighting, Particles, TONES } from './primitives'
import { heroTech } from '../../data/technologies'

const ACCENTS = [TONES.cyan, TONES.blue, TONES.violet, TONES.magenta]

/* ------------------------------------------------------------------ *
 * Core — the "system" every technology plugs into
 * ------------------------------------------------------------------ */
function Core({ hovered }) {
  const inner = useRef()
  const shell = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const ringC = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (inner.current) {
      inner.current.rotation.y += delta * 0.35
      inner.current.rotation.x += delta * 0.14
      const pulse = 1 + Math.sin(t * 1.6) * 0.035 + (hovered ? 0.08 : 0)
      inner.current.scale.setScalar(pulse)
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.18
      shell.current.rotation.z += delta * 0.06
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.32
    if (ringB.current) ringB.current.rotation.x += delta * 0.24
    if (ringC.current) ringC.current.rotation.y += delta * 0.4
  })

  return (
    <group>
      {/* Dark faceted solid — the light comes from the edges and the halo, not
          from the body, so the core reads as structure rather than a lamp. */}
      <mesh ref={inner} raycast={() => null}>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshStandardMaterial
          color="#06283a"
          emissive="#0e7490"
          emissiveIntensity={0.35}
          roughness={0.3}
          metalness={0.95}
          flatShading
        />
      </mesh>
      <mesh scale={1.02} raycast={() => null}>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshBasicMaterial color={TONES.cyan} wireframe transparent opacity={0.55} />
      </mesh>

      <mesh ref={shell} raycast={() => null}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color={TONES.cyan} wireframe transparent opacity={0.16} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]} raycast={() => null}>
        <torusGeometry args={[2.0, 0.012, 8, 96]} />
        <meshBasicMaterial color={TONES.cyan} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ringB} rotation={[0, Math.PI / 3, Math.PI / 5]} raycast={() => null}>
        <torusGeometry args={[2.45, 0.01, 8, 96]} />
        <meshBasicMaterial color={TONES.violet} transparent opacity={0.42} />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI / 1.8, Math.PI / 6, 0]} raycast={() => null}>
        <torusGeometry args={[2.9, 0.008, 8, 96]} />
        <meshBasicMaterial color={TONES.blue} transparent opacity={0.3} />
      </mesh>

      <Halo color={TONES.cyan} scale={5.4} opacity={0.26} />
      <pointLight color={TONES.cyan} intensity={20} distance={14} decay={2} />
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Orbiting technology node
 * ------------------------------------------------------------------ */
function TechNode({ tech, position, color, active, dimmed, onHover, onLeave, index }) {
  const mesh = useRef()

  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.x += delta * 0.4
    mesh.current.rotation.y += delta * 0.3
    const target = active ? 1.45 : 1
    mesh.current.scale.lerp(new THREE.Vector3(target, target, target), 0.14)
  })

  const opacity = dimmed ? 0.35 : 1

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(tech.name)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          onLeave()
        }}
      >
        <boxGeometry args={[0.44, 0.44, 0.44]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 1.8 : 0.6}
          roughness={0.22}
          metalness={0.7}
          transparent
          opacity={opacity}
        />
      </mesh>

      <mesh scale={1.5} raycast={() => null}>
        <boxGeometry args={[0.44, 0.44, 0.44]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={dimmed ? 0.08 : active ? 0.4 : 0.18} />
      </mesh>

      <Halo color={color} scale={active ? 2.6 : 1.8} opacity={dimmed ? 0.14 : active ? 0.75 : 0.4} />

      <Html center distanceFactor={11} position={[0, -0.62, 0]} zIndexRange={[30, 0]} wrapperClass="select-none">
        <div
          className="whitespace-nowrap font-display text-[13px] font-bold tracking-tight transition-opacity duration-200"
          style={{
            color: active ? '#ffffff' : '#cbd5e1',
            opacity: dimmed ? 0.3 : 1,
            textShadow: '0 2px 12px rgba(0,0,0,0.9)',
            pointerEvents: 'none',
          }}
        >
          {tech.name}
        </div>
      </Html>

      {active && (
        <Html center distanceFactor={11} position={[0, 1.15, 0]} zIndexRange={[40, 0]} wrapperClass="select-none">
          <div
            className="w-[248px] rounded-xl border border-white/12 bg-ink-900/95 p-3.5 text-left shadow-[0_24px_60px_-24px_rgba(0,0,0,1)] backdrop-blur-xl"
            style={{ pointerEvents: 'none' }}
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
              <span className="font-display text-[13px] font-bold text-white">{tech.name}</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{tech.use}</p>
          </div>
        </Html>
      )}
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Orbit assembly
 * ------------------------------------------------------------------ */
function System({ tier }) {
  const orbit = useRef()
  const [hovered, setHovered] = useState(null)

  const radius = tier === 'light' ? 2.9 : 3.5

  const nodes = useMemo(() => {
    // Fibonacci distribution: spreads the eight nodes evenly over a sphere, so
    // they stay separated on screen instead of collapsing into one flat band.
    const count = heroTech.length
    const golden = Math.PI * (3 - Math.sqrt(5))
    return heroTech.map((tech, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const ring = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      return {
        tech,
        color: ACCENTS[i % ACCENTS.length],
        position: [Math.cos(theta) * ring * radius, y * radius * 0.68, Math.sin(theta) * ring * radius],
      }
    })
  }, [radius])

  useFrame((state, delta) => {
    if (!orbit.current) return
    // pause the orbit while a node is being inspected
    orbit.current.rotation.y += delta * (hovered ? 0.02 : 0.13)
    orbit.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.06
  })

  return (
    <group>
      <Core hovered={Boolean(hovered)} />

      <group ref={orbit}>
        {nodes.map(({ tech, color, position }, i) => (
          <Line
            key={`edge-${tech.name}`}
            points={[
              [0, 0, 0],
              position,
            ]}
            color={color}
            lineWidth={hovered === tech.name ? 2.4 : 1.3}
            transparent
            opacity={hovered ? (hovered === tech.name ? 0.95 : 0.08) : 0.48}
            dashed
            dashSize={0.3}
            gapSize={0.2}
            raycast={() => null}
          />
        ))}

        {nodes.map(({ tech, color, position }, i) => (
          <TechNode
            key={tech.name}
            index={i}
            tech={tech}
            color={color}
            position={position}
            active={hovered === tech.name}
            dimmed={Boolean(hovered) && hovered !== tech.name}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
          />
        ))}
      </group>

      <Particles count={tier === 'light' ? 90 : 260} radius={11} color="#7dd3fc" size={0.05} speed={0.015} />
    </group>
  )
}

export default function HeroScene({ tier = 'full' }) {
  return (
    <>
      <Lighting />
      <CameraRig strength={tier === 'light' ? 0.25 : 0.85} />
      <System tier={tier} />
      <fog attach="fog" args={['#050505', 12, 26]} />
    </>
  )
}
