import { useEffect, useRef, useState } from 'react'

/**
 * Pointer position normalised to [-1, 1] on both axes.
 * Reads are throttled to one rAF frame so 3D scenes can consume it cheaply.
 */
export function useMousePosition({ enabled = true } = {}) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const frame = useRef(0)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return
    const onMove = (e) => {
      if (frame.current) return
      frame.current = requestAnimationFrame(() => {
        frame.current = 0
        setPos({
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: -((e.clientY / window.innerHeight) * 2 - 1),
        })
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [enabled])

  return pos
}

/**
 * Ref-based variant: no re-renders at all. Useful inside r3f frame loops
 * and for CSS-variable driven spotlight effects.
 */
export function useMouseRef({ enabled = true } = {}) {
  const ref = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return
    const onMove = (e) => {
      ref.current.x = (e.clientX / window.innerWidth) * 2 - 1
      ref.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])

  return ref
}
