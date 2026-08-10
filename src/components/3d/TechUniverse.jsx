import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html, Line, OrbitControls } from '@react-three/drei'
import { Halo, Lighting, Particles, SceneFog, TONES, toneColor, useScenePalette } from './primitives'
import { techCategories } from '../../data/technologies'

/** Even points on a sphere — keeps the category clusters from bunching up. */
function fibonacciSphere(count, radius) {
  const points = []
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = phi * i
    points.push([Math.cos(theta) * r * radius, y * radius * 0.72, Math.sin(theta) * r * radius])
  }
  return points
}

function CoreNode() {
  const mesh = useRef()
  const shell = useRef()

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.25
      mesh.current.rotation.x += delta * 0.1
      mesh.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04)
    }
    if (shell.current) shell.current.rotation.y -= delta * 0.12
  })

  return (
    <group>
      <mesh ref={mesh} raycast={() => null}>
        <icosahedronGeometry args={[0.85, 1]} />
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
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color={TONES.cyan} wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={shell} raycast={() => null}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial color={TONES.cyan} wireframe transparent opacity={0.2} />
      </mesh>
      <Halo color={TONES.cyan} scale={4.4} opacity={0.26} />
      <pointLight color={TONES.cyan} intensity={18} distance={12} decay={2} />
      {/* The core is deliberately unlabelled in 3D: whichever cluster sits at
          the back of the ring projects onto the centre, and a label here always
          ended up colliding with it. The panel carries a static caption instead. */}
    </group>
  )
}

function TechSatellite({ tech, position, color, active, dimmed, onHover, onLeave }) {
  const mesh = useRef()

  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.y += delta * 0.5
    const target = active ? 1.7 : 1
    mesh.current.scale.lerp(new THREE.Vector3(target, target, target), 0.15)
  })

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(tech)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          onLeave()
        }}
      >
        <icosahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 2 : 0.7}
          roughness={0.25}
          metalness={0.7}
          transparent
          opacity={dimmed ? 0.3 : 1}
        />
      </mesh>
      {active && <Halo color={color} scale={1.8} opacity={0.8} />}
    </group>
  )
}

function Cluster({ category, center, items, hovered, setHovered, radius }) {
  const { labelShadow } = useScenePalette()
  const color = toneColor(category.accent)
  const group = useRef()

  const placed = useMemo(() => {
    const pts = fibonacciSphere(items.length, radius)
    return items.map((tech, i) => ({ tech, pos: pts[i] }))
  }, [items, radius])

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.16
  })

  const anyHover = Boolean(hovered)
  const clusterHovered = hovered && items.some((t) => t.name === hovered.name)

  return (
    <group position={center}>
      {/* spine back to the core */}
      <Line
        points={[[0, 0, 0], [-center[0], -center[1], -center[2]]]}
        color={color}
        lineWidth={clusterHovered ? 2 : 1}
        transparent
        opacity={anyHover ? (clusterHovered ? 0.7 : 0.06) : 0.24}
        dashed
        dashSize={0.4}
        gapSize={0.28}
        raycast={() => null}
      />

      <mesh raycast={() => null}>
        <sphereGeometry args={[0.11, 12, 10]} />
        <meshBasicMaterial color={color} transparent opacity={anyHover && !clusterHovered ? 0.2 : 0.9} />
      </mesh>
      <Halo color={color} scale={2.4} opacity={anyHover && !clusterHovered ? 0.08 : 0.3} />

      <Html center distanceFactor={12} position={[0, radius + 0.55, 0]} zIndexRange={[20, 0]} wrapperClass="select-none">
        <div
          className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity"
          style={{
            color,
            opacity: anyHover && !clusterHovered ? 0.25 : 0.95,
            pointerEvents: 'none',
            textShadow: labelShadow,
          }}
        >
          {category.label}
        </div>
      </Html>

      <group ref={group}>
        {placed.map(({ tech, pos }) => (
          <TechSatellite
            key={tech.name}
            tech={tech}
            position={pos}
            color={color}
            active={hovered?.name === tech.name}
            dimmed={anyHover && hovered?.name !== tech.name}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
          />
        ))}
      </group>
    </group>
  )
}

export default function TechUniverse({ tier = 'full', onHoverChange }) {
  const [hovered, setHoveredState] = useState(null)

  const setHovered = (tech) => {
    setHoveredState(tech)
    onHoverChange?.(tech)
  }

  const perCategory = tier === 'light' ? 4 : 7
  const clusterRadius = tier === 'light' ? 0.95 : 1.15

  const clusters = useMemo(() => {
    // Clusters sit on a ring around the core with a staggered height rather
    // than on a sphere: a ring keeps them separated on screen as it rotates,
    // where a sphere buries some of them behind the core.
    const radius = tier === 'light' ? 3.6 : 5.0
    const count = techCategories.length
    return techCategories.map((c, i) => {
      const angle = (i / count) * Math.PI * 2
      // Alternate above/below the equator so no two neighbouring clusters
      // share a horizon line as the ring rotates past the camera.
      const y = (i % 2 === 0 ? 1 : -1) * (1.5 + (i % 3) * 0.6)
      return {
        category: c,
        center: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        items: c.items.slice(0, perCategory),
      }
    })
  }, [tier, perCategory])

  return (
    <>
      <Lighting intensity={0.85} />
      <CoreNode />
      {clusters.map(({ category, center, items }) => (
        <Cluster
          key={category.id}
          category={category}
          center={center}
          items={items}
          hovered={hovered}
          setHovered={setHovered}
          radius={clusterRadius}
        />
      ))}
      <Particles count={tier === 'light' ? 70 : 220} radius={12} size={0.035} speed={0.008} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!hovered}
        autoRotateSpeed={0.45}
        rotateSpeed={0.45}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={Math.PI / 2 - 0.75}
        maxPolarAngle={Math.PI / 2 + 0.75}
        makeDefault
      />
      <SceneFog near={14} far={30} />
    </>
  )
}
