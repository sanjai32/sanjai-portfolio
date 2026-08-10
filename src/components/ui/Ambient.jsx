import { useScrollProgress } from '../../hooks/useScrollProgress'

/**
 * Page-wide atmosphere.
 *
 * These blooms are deliberately STATIC. They are ~50vw circles behind an
 * 80px blur, and animating them (or the element wrapping them) makes the
 * compositor re-blur that area every single frame — measured at 5fps across
 * the whole site, versus 60fps once the animation stops. A blur that never
 * moves is rasterised once and then costs nothing, and at this scale and
 * opacity the drift was not visible anyway.
 */
export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      {/* base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,#0d1220_0%,#070709_45%,#050505_100%)]" />

      {/* grid, fading out toward the bottom of the viewport */}
      <div className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(100%_70%_at_50%_0%,#000_10%,transparent_75%)]" />

      {/* aurora blooms — static by design, see the note above */}
      <div className="absolute inset-0">
        <div className="absolute -left-[12%] top-[4%] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_62%)] blur-[70px]" />
        <div className="absolute -right-[10%] top-[24%] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),transparent_62%)] blur-[80px]" />
        <div className="absolute bottom-[-14%] left-[26%] h-[44vw] w-[44vw] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.13),transparent_62%)] blur-[80px]" />
      </div>

      {/* No film grain here. A full-viewport noise layer has to be repainted
          as the page scrolls, and it cost ~40fps for something invisible at
          the opacity it needs to be. The `.noise` utility is still available
          for small, static surfaces. */}

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_50%,transparent_55%,rgba(0,0,0,0.65)_100%)]" />
    </div>
  )
}

/** Thin gradient reading-progress bar pinned to the very top of the page. */
export function ScrollProgressBar() {
  const progress = useScrollProgress()
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.04]">
      <div
        className="h-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_14px_rgba(59,130,246,0.75)]"
        style={{ transform: `scaleX(${progress})`, transformOrigin: 'left' }}
      />
    </div>
  )
}

/** A soft accent bloom scoped to one section. */
export function SectionGlow({ tone = 'cyan', className = '' }) {
  const tones = {
    cyan: 'rgba(34,211,238,0.14)',
    blue: 'rgba(59,130,246,0.14)',
    violet: 'rgba(139,92,246,0.15)',
    magenta: 'rgba(217,70,239,0.13)',
  }
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute blur-[90px] ${className}`}
      style={{ background: `radial-gradient(circle, ${tones[tone]}, transparent 65%)` }}
    />
  )
}

/** Horizontal hairline that fades at both ends — used as a section divider. */
export function Hairline({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent ${className}`}
    />
  )
}
