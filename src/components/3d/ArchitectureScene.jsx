import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { CameraRig, FlowEdge, GlowNode, Lighting, Particles, toneColor } from './primitives'

/**
 * Lays a graph out in world space: centres it on the origin and scales it so
 * the whole thing fits a target frame. Doing this in JS (rather than with a
 * transformed parent group) keeps every downstream camera calculation in plain
 * world coordinates.
 */
export function useGraphLayout(architecture, { fitHeight = 9.5, fitWidth = 13 } = {}) {
  return useMemo(() => {
    const box = new THREE.Box3()
    architecture.nodes.forEach((n) => box.expandByPoint(new THREE.Vector3(...n.pos)))

    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)

    const scale = Math.min(fitHeight / Math.max(size.y, 0.001), fitWidth / Math.max(size.x, 0.001), 1.4)

    const nodes = architecture.nodes.map((n) => ({
      ...n,
      pos: [(n.pos[0] - center.x) * scale, (n.pos[1] - center.y) * scale, (n.pos[2] - center.z) * scale],
    }))

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
    const edges = architecture.edges
      .map((e, i) => ({ ...e, i, a: byId[e.from], b: byId[e.to] }))
      .filter((e) => e.a && e.b)

    return {
      nodes,
      edges,
      byId,
      scale,
      nodeScale: THREE.MathUtils.clamp(scale * 0.62, 0.3, 0.62),
      overviewDistance: Math.max(12, (size.y * scale) / (2 * Math.tan((42 * Math.PI) / 360)) + 3.5),
    }
  }, [architecture, fitHeight, fitWidth])
}

/**
 * Camera that either frames the whole graph or glides in to inspect one node.
 * Movement is spring-free lerp at a deliberately low rate — the transition
 * should read as a camera move, not a jump cut.
 */
function FocusCamera({ layout, focusId, enabled = true }) {
  const { camera } = useThree()
  const lookAt = useRef(new THREE.Vector3(0, 0, 0))
  const desired = useRef(new THREE.Vector3())
  const desiredLook = useRef(new THREE.Vector3())

  useFrame((state) => {
    const node = focusId ? layout.byId[focusId] : null

    if (node) {
      desired.current.set(node.pos[0] * 0.55, node.pos[1], node.pos[2] + 5.4)
      desiredLook.current.set(node.pos[0], node.pos[1], node.pos[2])
    } else {
      desired.current.set(0, 0, layout.overviewDistance)
      desiredLook.current.set(0, 0, 0)
    }

    if (enabled) {
      desired.current.x += state.pointer.x * 1.1
      desired.current.y += state.pointer.y * 0.7
    }

    camera.position.lerp(desired.current, 0.055)
    lookAt.current.lerp(desiredLook.current, 0.075)
    camera.lookAt(lookAt.current)
  })

  return null
}

/** The graph itself, plus a whisper of pointer-driven rotation. */
function Graph({ layout, focusId, hoverId, onHover, onLeave, tilt = true }) {
  const group = useRef()

  useFrame((state) => {
    if (!group.current || !tilt) return
    const targetY = state.pointer.x * 0.22
    const targetX = -state.pointer.y * 0.1
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05
  })

  const spotlight = hoverId ?? focusId

  return (
    <group ref={group}>
      {layout.edges.map((edge) => {
        const lit = spotlight === edge.from || spotlight === edge.to
        return (
          <FlowEdge
            key={`${edge.from}-${edge.to}`}
            index={edge.i}
            from={edge.a.pos}
            to={edge.b.pos}
            color={toneColor(edge.b.tone)}
            active={lit}
            dimmed={Boolean(spotlight) && !lit}
          />
        )
      })}

      {layout.nodes.map((node, i) => (
        <GlowNode
          key={node.id}
          index={i}
          node={node}
          scale={layout.nodeScale}
          active={spotlight === node.id}
          dimmed={Boolean(spotlight) && spotlight !== node.id}
          onHover={onHover}
          onLeave={onLeave}
          labelDistance={9}
        />
      ))}
    </group>
  )
}

/**
 * Shared architecture visualisation. All three case studies render through
 * this — each one supplies its own nodes/edges plus any scene-specific extras
 * via `children`.
 */
export default function ArchitectureScene({
  architecture,
  focusId,
  hoverId,
  onHover,
  onLeave,
  tier = 'full',
  fitHeight = 9.5,
  children,
}) {
  const layout = useGraphLayout(architecture, { fitHeight })
  const { camera } = useThree()

  // Start framed on the whole graph rather than lerping in from the default.
  useEffect(() => {
    camera.position.set(0, 0, layout.overviewDistance)
    camera.lookAt(0, 0, 0)
  }, [camera, layout.overviewDistance])

  return (
    <>
      <Lighting intensity={0.95} />
      <FocusCamera layout={layout} focusId={focusId} enabled={tier === 'full'} />
      <Graph
        layout={layout}
        focusId={focusId}
        hoverId={hoverId}
        onHover={onHover}
        onLeave={onLeave}
        tilt={tier === 'full'}
      />
      {children?.(layout)}
      {/* No ground plane here — these graphs read top-to-bottom, and a floor
          seen edge-on just draws horizontal streaks behind the nodes. */}
      <Particles count={tier === 'light' ? 60 : 170} radius={13} size={0.04} speed={0.01} />
      <fog attach="fog" args={['#050505', 16, 40]} />
    </>
  )
}

export { CameraRig }
