import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, Preload } from '@react-three/drei'
import { useRenderTier } from '../../hooks/useEnvironment'

/**
 * Every WebGL scene on the site mounts through here.
 *
 * Responsibilities:
 *  - never mount a Canvas at all when the tier is 'none' (no WebGL / reduced
 *    motion) — the CSS `fallback` renders instead
 *  - only start the render loop once the scene is actually on screen, and stop
 *    it again when it leaves, so scrolling past a section costs nothing
 *  - clamp DPR harder on mobile, where fill rate is the bottleneck
 */
export default function Stage({
  children,
  fallback = null,
  className = '',
  camera = { position: [0, 0, 12], fov: 45 },
  dpr,
  alpha = true,
  eventPrefix,
  onCreated,
  lazyRootMargin = '240px',
}) {
  const tier = useRenderTier()
  const hostRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [everVisible, setEverVisible] = useState(false)

  useEffect(() => {
    const node = hostRef.current
    if (!node || tier === 'none') return
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setEverVisible(true)
      },
      { rootMargin: lazyRootMargin, threshold: 0.01 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [tier, lazyRootMargin])

  if (tier === 'none') {
    return (
      <div ref={hostRef} className={className}>
        {fallback}
      </div>
    )
  }

  const resolvedDpr = dpr ?? (tier === 'light' ? [1, 1.5] : [1, 2])

  return (
    <div ref={hostRef} className={className}>
      {everVisible ? (
        <Canvas
          camera={camera}
          dpr={resolvedDpr}
          frameloop={visible ? 'always' : 'never'}
          eventPrefix={eventPrefix}
          onCreated={onCreated}
          gl={{
            alpha,
            antialias: tier === 'full',
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
          style={{ width: '100%', height: '100%' }}
        >
          <Suspense fallback={null}>{children}</Suspense>
          <AdaptiveDpr pixelated />
          <Preload all />
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  )
}
