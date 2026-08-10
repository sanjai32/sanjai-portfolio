import { useEffect, useState } from 'react'

/** Matches a media query and stays in sync with it. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (e) => setMatches(e.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')
export const useIsTouch = () => useMediaQuery('(hover: none)')

/**
 * WebGL availability. Checked once — if the context cannot be created there is
 * no point mounting any Canvas, and every 3D block falls back to CSS.
 */
let cachedWebgl = null
export function useWebGL() {
  const [ok, setOk] = useState(cachedWebgl ?? true)

  useEffect(() => {
    if (cachedWebgl !== null) {
      setOk(cachedWebgl)
      return
    }
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      cachedWebgl = Boolean(gl)
      if (gl) {
        const lose = gl.getExtension('WEBGL_lose_context')
        lose?.loseContext()
      }
    } catch {
      cachedWebgl = false
    }
    setOk(cachedWebgl)
  }, [])

  return ok
}

/**
 * Single source of truth for "how much 3D should this device do".
 *   full   → desktop, motion allowed
 *   light  → mobile / touch, reduced particle + node counts
 *   none   → no WebGL or reduced-motion preference; render CSS fallbacks
 */
export function useRenderTier() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const webgl = useWebGL()

  if (!webgl || reduced) return 'none'
  return mobile ? 'light' : 'full'
}
