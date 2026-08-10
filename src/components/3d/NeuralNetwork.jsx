import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { CameraRig, Halo, Lighting, Particles, SceneFog, TONES, getGlowTexture, useScenePalette } from './primitives'

const CONCEPTS = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'OCR', 'LLMs', 'AI Automation']

/**
 * A layered network of nodes with signals travelling forward through it.
 * Structure is illustrative of how the concepts connect — it is not a
 * depiction of any specific trained model.
 */
function Network({ tier }) {
  const { labelShadow } = useScenePalette()
  const group = useRef()
  const linesRef = useRef()
  const pulseRef = useRef()

  const layers = tier === 'light' ? [3, 5, 4, 2] : [4, 7, 7, 5, 3]
  const spacing = 2.2

  const { nodes, connections } = useMemo(() => {
    const nodes = []
    const connections = []
    layers.forEach((count, li) => {
      const x = (li - (layers.length - 1) / 2) * spacing
      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * 1.05
        nodes.push({
          x,
          y,
          z: (Math.sin(li * 2.1 + i * 1.7) * 0.5),
          layer: li,
          idx: nodes.length,
          seed: Math.random() * Math.PI * 2,
        })
      }
    })
    for (let li = 0; li < layers.length - 1; li++) {
      const a = nodes.filter((n) => n.layer === li)
      const b = nodes.filter((n) => n.layer === li + 1)
      a.forEach((from) => {
        b.forEach((to, j) => {
          // thin the graph out so it reads as structure rather than noise
          if ((from.idx + j) % (tier === 'light' ? 2 : 3) !== 0) return
          connections.push({ from, to })
        })
      })
    }
    return { nodes, connections }
  }, [tier])

  const linePositions = useMemo(() => {
    const arr = new Float32Array(connections.length * 6)
    connections.forEach((c, i) => {
      arr.set([c.from.x, c.from.y, c.from.z, c.to.x, c.to.y, c.to.z], i * 6)
    })
    return arr
  }, [connections])

  const nodePositions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3)
    nodes.forEach((n, i) => arr.set([n.x, n.y, n.z], i * 3))
    return arr
  }, [nodes])

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const glow = useMemo(() => getGlowTexture(), [])
  const meshRef = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.18) * 0.22 + state.pointer.x * 0.18
      group.current.rotation.x = -state.pointer.y * 0.1
    }

    // per-node breathing, written straight into the instance matrices
    if (meshRef.current) {
      nodes.forEach((n, i) => {
        const activation = 0.5 + 0.5 * Math.sin(t * 1.4 - n.layer * 0.9 + n.seed)
        dummy.position.set(n.x, n.y + Math.sin(t * 0.5 + n.seed) * 0.06, n.z)
        dummy.scale.setScalar(0.1 + activation * 0.075)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
      })
      meshRef.current.instanceMatrix.needsUpdate = true
    }

    // a signal front sweeping left→right across the layers
    if (pulseRef.current) {
      pulseRef.current.material.opacity = 0.24 + Math.sin(t * 2) * 0.08
      pulseRef.current.position.x = ((t * 1.4) % (spacing * layers.length)) - (spacing * layers.length) / 2
    }
  })

  return (
    <group ref={group}>
      <lineSegments ref={linesRef} raycast={() => null}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={TONES.violet}
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <instancedMesh ref={meshRef} args={[undefined, undefined, nodes.length]} raycast={() => null}>
        <sphereGeometry args={[1, 12, 10]} />
        <meshStandardMaterial
          color={TONES.cyan}
          emissive={TONES.cyan}
          emissiveIntensity={1.5}
          roughness={0.3}
          metalness={0.4}
        />
      </instancedMesh>

      {/* A sprite rather than a plane: the radial texture gives the signal front
          soft edges instead of a hard magenta bar. */}
      <sprite ref={pulseRef} scale={[2.4, 10, 1]} raycast={() => null}>
        <spriteMaterial
          map={glow}
          color={TONES.magenta}
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* concept labels anchored around the network */}
      {CONCEPTS.slice(0, tier === 'light' ? 4 : 6).map((label, i) => {
        const angle = (i / (tier === 'light' ? 4 : 6)) * Math.PI * 2
        const pos = [Math.cos(angle) * 6.2, Math.sin(angle) * 3.4, Math.sin(angle * 2) * 1.2]
        const color = [TONES.cyan, TONES.blue, TONES.violet, TONES.magenta][i % 4]
        return (
          <group key={label} position={pos}>
            <mesh raycast={() => null}>
              <octahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} metalness={0.6} />
            </mesh>
            <Halo color={color} scale={1.6} opacity={0.4} />
            <Html center distanceFactor={13} position={[0, -0.45, 0]} zIndexRange={[20, 0]} wrapperClass="select-none">
              <div
                className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em]"
                style={{ color, pointerEvents: 'none', textShadow: labelShadow }}
              >
                {label}
              </div>
            </Html>
          </group>
        )
      })}
    </group>
  )
}

export default function NeuralNetwork({ tier = 'full' }) {
  return (
    <>
      <Lighting intensity={0.8} />
      <CameraRig strength={tier === 'light' ? 0.2 : 0.5} />
      <Network tier={tier} />
      <Particles count={tier === 'light' ? 60 : 200} radius={12} size={0.035} speed={0.01} />
      <SceneFog near={13} far={30} />
    </>
  )
}
