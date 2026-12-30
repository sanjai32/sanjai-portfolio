import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import AssetCaseStudy from './AssetCaseStudy'
import AssessmentCaseStudy from './AssessmentCaseStudy'
import PdfCaseStudy from './PdfCaseStudy'
import CourtCaseStudy from './CourtCaseStudy'
import { getProject } from '../../data/projects'
import { suspendScenes } from '../3d/sceneGate'

const BODIES = {
  asset: AssetCaseStudy,
  assessment: AssessmentCaseStudy,
  court: CourtCaseStudy,
  pdf: PdfCaseStudy,
}

const ACCENT = {
  magenta: { text: 'text-acc-magenta', bar: 'from-fuchsia-400 to-violet-500', glow: 'rgba(217,70,239,0.2)' },
  cyan: { text: 'text-acc-cyan', bar: 'from-cyan-400 to-blue-500', glow: 'rgba(34,211,238,0.2)' },
  violet: { text: 'text-acc-violet', bar: 'from-violet-400 to-fuchsia-500', glow: 'rgba(139,92,246,0.2)' },
  blue: { text: 'text-acc-blue', bar: 'from-blue-400 to-cyan-400', glow: 'rgba(59,130,246,0.2)' },
}

/**
 * Full-screen case-study surface. Rendered as a modal dialog so the reading
 * experience owns the whole viewport without losing the visitor's place on
 * the page behind it.
 */
export default function CaseStudy({ projectId, onClose }) {
  const project = projectId ? getProject(projectId) : null
  const scrollRef = useRef(null)
  const closeRef = useRef(null)
  const restoreFocus = useRef(null)

  useEffect(() => {
    if (!project) return

    restoreFocus.current = document.activeElement
    const scrollY = window.scrollY

    // Freeze the page behind the dialog without losing scroll position.
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'

    // Park every scene on the page behind us. Frozen scroll means their own
    // visibility checks can never fire, so without this they keep rendering
    // under the dialog and compete with the case study's own 3D.
    const releaseScenes = suspendScenes()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    const focusTimer = setTimeout(() => closeRef.current?.focus(), 80)

    return () => {
      releaseScenes()
      window.removeEventListener('keydown', onKey)
      clearTimeout(focusTimer)

      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''

      // Un-fixing the body drops the document back to scroll 0, so we have to
      // put it back — but `html { scroll-behavior: smooth }` would animate that
      // as a visible scroll all the way down the page. Suspend smooth scrolling
      // for the restore, then hand it back.
      const html = document.documentElement
      const previousBehavior = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'
      window.scrollTo(0, scrollY)
      html.style.scrollBehavior = previousBehavior

      // preventScroll matters here too: re-focusing the card's button would
      // otherwise scroll it into view and undo the restore.
      restoreFocus.current?.focus?.({ preventScroll: true })
    }
  }, [project, onClose])

  const accent = ACCENT[project?.accent] ?? ACCENT.cyan
  const Body = project ? BODIES[project.id] : null

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Opaque, not blurred: a backdrop-filter here would make the
              compositor blur the whole live page every frame, and at this
              opacity there is nothing left to see through it anyway. */}
          <div className="absolute inset-0 bg-canvas" onClick={onClose} aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col sm:inset-3 sm:rounded-3xl sm:border sm:border-line/12 lg:inset-6"
            style={{ background: 'linear-gradient(180deg, rgb(var(--c-elev)) 0%, rgb(var(--c-bg)) 100%)' }}
          >
            {/* ── Header ── */}
            <header className="relative z-10 shrink-0 border-b border-line/10 bg-canvas">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-24 h-48 blur-3xl"
                style={{ background: `radial-gradient(50% 100% at 50% 100%, ${accent.glow}, transparent 70%)` }}
              />
              <div className="relative mx-auto flex w-full max-w-6xl items-start justify-between gap-5 px-5 py-5 sm:px-8 sm:py-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`font-mono text-2xs font-bold tracking-[0.2em] ${accent.text}`}>
                      {project.number}
                    </span>
                    <span className="h-3 w-px bg-line/20" />
                    <span className="truncate font-mono text-2xs uppercase tracking-[0.14em] text-faint">
                      {project.category}
                    </span>
                  </div>
                  <h2
                    id="case-study-title"
                    className="mt-2 font-display text-[clamp(1.25rem,3.4vw,2.1rem)] font-extrabold leading-tight tracking-tight text-fg"
                  >
                    {project.title}
                  </h2>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line/15 bg-line/[0.045] text-body transition-all duration-300 hover:-translate-y-0.5 hover:border-line/35 hover:bg-line/[0.1] hover:text-fg"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className={`h-px w-full bg-gradient-to-r ${accent.bar} opacity-40`} />
            </header>

            {/* ── Body ── */}
            <div ref={scrollRef} className="relative flex-1 overflow-y-auto overscroll-contain">
              <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
                {Body && <Body project={project} scrollRef={scrollRef} />}

                <div className="mt-16 flex justify-center border-t border-line/10 pt-10">
                  <button type="button" onClick={onClose} className="btn-ghost">
                    Close case study
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
