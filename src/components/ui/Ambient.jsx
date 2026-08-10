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
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-canvas">
      {/* base wash */}
      <div className="absolute inset-0 bg-canvas" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% -10%, rgb(var(--c-blue) / 0.09) 0%, transparent 45%)',
        }}
      />

      {/* grid, fading out toward the bottom of the viewport */}
      <div className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(100%_70%_at_50%_0%,#000_10%,transparent_75%)]" />

      {/* aurora blooms — static by design, see the note above */}
      <div className="absolute inset-0">
        <div className="absolute -left-[12%] top-[4%] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgb(var(--c-cyan) / var(--glow-a)),transparent_62%)] blur-[70px]" />
        <div className="absolute -right-[10%] top-[24%] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgb(var(--c-violet) / var(--glow-a)),transparent_62%)] blur-[80px]" />
        <div className="absolute bottom-[-14%] left-[26%] h-[44vw] w-[44vw] rounded-full bg-[radial-gradient(circle,rgb(var(--c-blue) / var(--glow-a)),transparent_62%)] blur-[80px]" />
      </div>

      {/* No film grain here. A full-viewport noise layer has to be repainted
          as the page scrolls, and it cost ~40fps for something invisible at
          the opacity it needs to be. The `.noise` utility is still available
          for small, static surfaces. */}

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(100% 100% at 50% 50%, transparent 55%, var(--vignette) 100%)',
        }}
      />
    </div>
  )
}

/** Thin gradient reading-progress bar pinned to the very top of the page. */
export function ScrollProgressBar() {
  const progress = useScrollProgress()
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-line/[0.045]">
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
    cyan: 'rgb(var(--c-cyan) / var(--glow-a))',
    blue: 'rgb(var(--c-blue) / var(--glow-a))',
    violet: 'rgb(var(--c-violet) / var(--glow-a))',
    magenta: 'rgb(var(--c-magenta) / var(--glow-a))',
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
      className={`h-px w-full bg-gradient-to-r from-transparent via-line/15 to-transparent ${className}`}
    />
  )
}
