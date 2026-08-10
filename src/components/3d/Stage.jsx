import { Suspense, useEffect, useId, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor, Preload } from '@react-three/drei'
import { useRenderTier } from '../../hooks/useEnvironment'
import { dropStage, reportStage, useIsActiveStage, useScenesSuspended } from './sceneGate'

// Enough granularity for the gate to compare how much of each canvas is on
// screen, without firing an observer callback on every stray pixel.
const THRESHOLDS = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1]

/**
 * Every WebGL scene on the site mounts through here.
 *
 * Responsibilities:
 *  - never mount a Canvas at all when the tier is 'none' (no WebGL / reduced
 *    motion) — the CSS `fallback` renders instead
 *  - report visibility to the scene gate, which allows exactly one canvas to
 *    run at a time, so two neighbouring scenes never split the frame budget
 *  - stop rendering entirely when an overlay covers the page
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
  priority = false,
}) {
  const tier = useRenderTier()
  const suspended = useScenesSuspended()
  const id = useId()
  const isActive = useIsActiveStage(id)
  const hostRef = useRef(null)
  const [everVisible, setEverVisible] = useState(false)
  // 0..1 render-scale, driven down by PerformanceMonitor on slow machines.
  const [quality, setQuality] = useState(1)

  useEffect(() => {
    const node = hostRef.current
    if (!node || tier === 'none') return

    const io = new IntersectionObserver(
      ([entry]) => {
        // Mount as soon as the canvas is anywhere near the viewport, but only
        // claim the render slot in proportion to how much of it is showing.
        if (entry.isIntersecting) setEverVisible(true)
        reportStage(id, entry.isIntersecting ? entry.intersectionRatio : 0, priority)
      },
      { rootMargin: lazyRootMargin, threshold: THRESHOLDS },
    )
    io.observe(node)

    return () => {
      io.disconnect()
      dropStage(id)
    }
  }, [tier, lazyRootMargin, id, priority])

  if (tier === 'none') {
    return (
      <div ref={hostRef} className={className}>
        {fallback}
      </div>
    )
  }

  // Resolution = the display's own pixel ratio, capped for the tier, then
  // scaled by PerformanceMonitor's verdict. Note this must start from
  // devicePixelRatio: passing r3f a bare number forces that ratio outright, so
  // a ceiling of 1.5 would render a 1x display at 1.5x — 2.25x the pixels, on
  // exactly the machines least able to afford them.
  const deviceDpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1
  const ceiling = dpr?.[1] ?? (tier === 'light' ? 1.25 : 2)
  const resolvedDpr = Math.max(0.6, Math.min(ceiling, Math.min(deviceDpr, ceiling) * quality))

  // The gate has already accounted for suspension when picking the active
  // stage; `suspended` is only re-checked here so a non-priority canvas stops
  // on the same render as the overlay appears.
  const running = isActive && (priority || !suspended)

  return (
    <div ref={hostRef} className={className}>
      {everVisible ? (
        <Canvas
          camera={camera}
          dpr={resolvedDpr}
          frameloop={running ? 'always' : 'never'}
          eventPrefix={eventPrefix}
          onCreated={onCreated}
          performance={{ min: 0.5 }}
          gl={{
            alpha,
            // MSAA is a per-pixel cost, and a CPU rasteriser cannot afford it.
            antialias: tier === 'full',
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
          style={{ width: '100%', height: '100%' }}
        >
          <Suspense fallback={null}>{children}</Suspense>
          {/* These scenes are fill-rate bound, so resolution is the right dial
              to turn when a machine cannot keep up — it degrades smoothly,
              where dropping geometry would visibly change the diagram. */}
          <PerformanceMonitor
            factor={1}
            bounds={(refreshRate) => (refreshRate > 90 ? [50, 90] : [45, 60])}
            onChange={({ factor }) => setQuality(0.55 + 0.45 * factor)}
            onFallback={() => setQuality(0.5)}
          />
          <AdaptiveDpr pixelated />
          <Preload all />
        </Canvas>
      ) : (
        fallback
      )}
    </div>
  )
}
