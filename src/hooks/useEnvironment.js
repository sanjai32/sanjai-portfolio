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
 * Renderers that mean "there is no GPU behind this WebGL context". Chrome falls
 * back to SwiftShader, and Mesa to llvmpipe/softpipe, whenever hardware
 * acceleration is unavailable or blocklisted — which is common on Linux. These
 * rasterise on the CPU, so fill rate, not draw calls, becomes the bottleneck
 * and a scene that is trivial on a real GPU can drop to single-digit fps.
 */
const SOFTWARE_RENDERERS = /swiftshader|llvmpipe|softpipe|software|basic render|apple software/i

/**
 * WebGL availability and quality, probed once. If a context cannot be created
 * there is no point mounting any Canvas and every 3D block falls back to CSS;
 * if it can but is CPU-rasterised, we drop a tier instead.
 */
let cachedGl = null
function probeWebGL() {
  if (cachedGl) return cachedGl
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) {
      cachedGl = { ok: false, software: false }
      return cachedGl
    }
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '') : ''
    cachedGl = { ok: true, software: SOFTWARE_RENDERERS.test(renderer), renderer }
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    cachedGl = { ok: false, software: false }
  }
  return cachedGl
}

export function useWebGL() {
  const [state, setState] = useState(() => cachedGl ?? { ok: true, software: false })
  useEffect(() => setState(probeWebGL()), [])
  return state
}

/**
 * Single source of truth for "how much 3D should this device do".
 *   full   → desktop with a real GPU, motion allowed
 *   light  → mobile: fewer particles, simpler geometry, lower resolution
 *   none   → no WebGL, CPU-rasterised WebGL, or reduced-motion preference —
 *            render the CSS fallbacks instead
 *
 * Software rendering lands in `none` rather than `light` on purpose. These
 * scenes turn out to be bound by per-draw-call cost rather than pixels there
 * (quartering the resolution changes nothing), so trimming particles or
 * resolution does not rescue it — measured ~8fps either way. The CSS fallbacks
 * carry the same information and run at 60fps, which is the better trade.
 */
export function useRenderTier() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const { ok, software } = useWebGL()

  if (!ok || reduced || software) return 'none'
  return mobile ? 'light' : 'full'
}

/** True when WebGL is being rasterised on the CPU. */
export function useSoftwareRenderer() {
  return useWebGL().software
}
