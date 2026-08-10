import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'

export const TONES = {
  cyan: '#22D3EE',
  blue: '#3B82F6',
  violet: '#8B5CF6',
  magenta: '#D946EF',
  slate: '#93A5C0',
}

export const toneColor = (tone) => TONES[tone] ?? TONES.cyan

/**
 * Scene palette. WebGL cannot read CSS variables, so the values the 3D scenes
 * need are mirrored here — one place to change fog, particle colour and label
 * legibility across every scene.
 */
export const SCENE = {
  fog: '#050505',
  particle: '#93c5fd',
  glow: 1,
  labelShadow: '0 2px 12px rgba(0,0,0,0.95)',
}

export function useScenePalette() {
  return SCENE
}

/* ------------------------------------------------------------------ *
 * Glow sprite texture — generated once on a 2D canvas, shared by every
 * halo in the app. Avoids shipping any image asset.
 * ------------------------------------------------------------------ */
let glowTexture = null
export function getGlowTexture() {
  if (glowTexture) return glowTexture
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.55)')
  grad.addColorStop(0.6, 'rgba(255,255,255,0.12)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  glowTexture = new THREE.CanvasTexture(canvas)
  glowTexture.colorSpace = THREE.SRGBColorSpace
  return glowTexture
}

/** Soft additive bloom behind an object. */
export function Halo({ color = TONES.cyan, scale = 2.2, opacity = 0.55 }) {
  const texture = useMemo(() => getGlowTexture(), [])
  const { glow } = useScenePalette()
  return (
    <sprite scale={[scale, scale, 1]}>
      <spriteMaterial
        map={texture}
        color={color}
        transparent
        opacity={opacity * glow}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  )
}

/* ------------------------------------------------------------------ *
 * Node
 * ------------------------------------------------------------------ */

const GEOMETRY = {
  actor: (s) => <icosahedronGeometry args={[s * 0.62, 1]} />,
  api: (s) => <boxGeometry args={[s * 1.05, s * 1.05, s * 1.05]} />,
  engine: (s) => <octahedronGeometry args={[s * 0.72, 0]} />,
  ai: (s) => <dodecahedronGeometry args={[s * 0.66, 0]} />,
  store: (s) => <cylinderGeometry args={[s * 0.55, s * 0.55, s * 0.7, 24]} />,
  ui: (s) => <boxGeometry args={[s * 1.35, s * 0.85, s * 0.16]} />,
  flow: (s) => <torusGeometry args={[s * 0.5, s * 0.16, 12, 28]} />,
  external: (s) => <sphereGeometry args={[s * 0.6, 24, 16]} />,
}

/**
 * A single architecture node: emissive solid + halo + DOM label.
 * Hover state is owned by the parent so only one node can be active at a time.
 */
export function GlowNode({
  node,
  active = false,
  dimmed = false,
  onHover,
  onLeave,
  scale = 1,
  showLabel = true,
  labelDistance = 9,
  index = 0,
}) {
  const group = useRef()
  const mesh = useRef()
  const color = toneColor(node.tone)
  const Geo = GEOMETRY[node.kind] ?? GEOMETRY.api
  const { labelShadow } = useScenePalette()

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    // gentle idle bob, phase-shifted per node so the graph never pulses in unison
    group.current.position.y = node.pos[1] + Math.sin(t * 0.7 + index * 1.3) * 0.11
    if (mesh.current) {
      mesh.current.rotation.y += delta * (active ? 0.75 : 0.22)
      mesh.current.rotation.x += delta * 0.08
      const target = active ? 1.28 : 1
      mesh.current.scale.lerp({ x: target, y: target, z: target }, 0.12)
    }
  })

  const opacity = dimmed ? 0.28 : 1

  return (
    <group ref={group} position={node.pos}>
      <mesh
        ref={mesh}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover?.(node.id)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          onLeave?.()
        }}
      >
        {Geo(scale)}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 1.5 : 0.55}
          roughness={0.28}
          metalness={0.55}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* wireframe shell adds technical texture without extra draw cost weight */}
      <mesh scale={1.22} raycast={() => null}>
        {Geo(scale)}
        <meshBasicMaterial color={color} wireframe transparent opacity={dimmed ? 0.06 : active ? 0.32 : 0.14} />
      </mesh>

      <Halo color={color} scale={scale * (active ? 4.2 : 3.1)} opacity={dimmed ? 0.12 : active ? 0.6 : 0.34} />

      {showLabel && (
        <Html
          center
          distanceFactor={labelDistance}
          position={[0, -scale * 1.5, 0]}
          zIndexRange={[20, 0]}
          style={{ pointerEvents: 'none', transition: 'opacity .25s ease' }}
          wrapperClass="select-none"
        >
          <div
            className="whitespace-nowrap text-center"
            style={{ opacity: dimmed ? 0.35 : 1, textShadow: labelShadow }}
          >
            <div
              className={`font-display text-[13px] font-bold leading-tight tracking-tight ${
                active ? 'text-fg' : 'text-fg/85'
              }`}
            >
              {node.label}
            </div>
            {node.sub && (
              <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color }}>
                {node.sub}
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Edge
 * ------------------------------------------------------------------ */

/**
 * Connection between two nodes: a dashed line that scrolls, plus a bead of
 * light travelling along it — the "data is moving through here" cue.
 */
export function FlowEdge({ from, to, color = TONES.cyan, active = false, dimmed = false, index = 0, pulses = true }) {
  const lineRef = useRef()
  const pulseRef = useRef()

  const [a, b] = useMemo(() => [new THREE.Vector3(...from), new THREE.Vector3(...to)], [from, to])
  const points = useMemo(() => {
    // bow the line slightly so parallel edges stay readable
    const mid = a.clone().lerp(b, 0.5)
    mid.z += 0.35
    return new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(20)
  }, [a, b])

  useFrame((state, delta) => {
    if (lineRef.current?.material) {
      lineRef.current.material.dashOffset -= delta * (active ? 1.1 : 0.4)
    }
    if (pulseRef.current) {
      const t = ((state.clock.elapsedTime * (active ? 0.55 : 0.3) + index * 0.23) % 1)
      const idx = Math.min(points.length - 1, Math.floor(t * (points.length - 1)))
      pulseRef.current.position.copy(points[idx])
      const fade = Math.sin(t * Math.PI)
      pulseRef.current.scale.setScalar(0.055 + fade * 0.075)
      pulseRef.current.material.opacity = (dimmed ? 0.15 : active ? 1 : 0.7) * fade
    }
  })

  return (
    <group>
      <Line
        ref={lineRef}
        points={points}
        color={color}
        lineWidth={active ? 2 : 1.1}
        transparent
        opacity={dimmed ? 0.1 : active ? 0.85 : 0.4}
        dashed
        dashSize={0.24}
        gapSize={0.16}
        raycast={() => null}
      />
      {pulses && (
        <mesh ref={pulseRef} raycast={() => null}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshBasicMaterial color={color} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Ambience
 * ------------------------------------------------------------------ */

/** Drifting dust. One draw call — a single `points` object. */
export function Particles({ count = 240, radius = 14, color, size = 0.045, speed = 0.02 }) {
  const ref = useRef()
  const palette = useScenePalette()
  const resolved = color ?? palette.particle

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // even-ish spherical shell distribution
      const r = radius * Math.cbrt(Math.random())
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count, radius])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * speed
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.08
  })

  return (
    <points ref={ref} raycast={() => null}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={resolved}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Shared three-point lighting rig so every scene reads the same way. */
export function Lighting({ intensity = 1 }) {
  return (
    <>
      <ambientLight intensity={0.65 * intensity} />
      <directionalLight position={[6, 8, 6]} intensity={1.15 * intensity} color="#dbeafe" />
      <pointLight position={[-8, -4, 6]} intensity={26 * intensity} color={TONES.violet} distance={30} decay={2} />
      <pointLight position={[8, 5, -4]} intensity={22 * intensity} color={TONES.cyan} distance={30} decay={2} />
    </>
  )
}

/**
 * Camera drift that follows the pointer. Intentionally slow and small —
 * enough to give the scene parallax, never enough to feel like it is fighting
 * the user for control.
 */
export function CameraRig({ strength = 0.6, damping = 0.045, lookAt = [0, 0, 0], enabled = true }) {
  const target = useMemo(() => new THREE.Vector3(...lookAt), [lookAt])
  const base = useRef(null)
  const { camera } = useThree()

  useFrame((state) => {
    if (!base.current) base.current = camera.position.clone()
    if (!enabled) return
    const { x, y } = state.pointer
    camera.position.x += (base.current.x + x * strength - camera.position.x) * damping
    camera.position.y += (base.current.y + y * strength * 0.7 - camera.position.y) * damping
    camera.lookAt(target)
  })

  return null
}

/** Fine grid plane used as a floor in the architecture scenes. */
export function GridFloor({ y = -6, size = 40, divisions = 40, color = '#1e3a5f', opacity = 0.35 }) {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(size, divisions, color, color)
    g.material.transparent = true
    g.material.opacity = opacity
    g.material.depthWrite = false
    return g
  }, [size, divisions, color, opacity])

  return <primitive object={grid} position={[0, y, 0]} raycast={() => null} />
}

/**
 * Fog that matches the page background. Without this the scene fades to black
 * in light mode, which reads as a hole punched in the page.
 */
export function SceneFog({ near = 12, far = 28 }) {
  const { fog } = useScenePalette()
  return <fog attach="fog" args={[fog, near, far]} />
}
