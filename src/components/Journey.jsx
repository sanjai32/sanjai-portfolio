import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { SectionGlow } from './ui/Ambient'
import { journey } from '../data/experience'
import { useIsMobile, useReducedMotion } from '../hooks/useEnvironment'

const TONE = {
  cyan: { dot: '#22D3EE', text: 'text-cyan-300', border: 'border-cyan-400/40', glow: 'rgba(34,211,238,0.18)' },
  blue: { dot: '#3B82F6', text: 'text-blue-300', border: 'border-blue-400/40', glow: 'rgba(59,130,246,0.18)' },
  violet: { dot: '#8B5CF6', text: 'text-violet-300', border: 'border-violet-400/40', glow: 'rgba(139,92,246,0.18)' },
  magenta: { dot: '#D946EF', text: 'text-fuchsia-300', border: 'border-fuchsia-400/40', glow: 'rgba(217,70,239,0.18)' },
}

function StepCard({ item, active, index }) {
  const tone = TONE[item.tone] ?? TONE.cyan
  return (
    <article
      className={`relative flex h-full w-[76vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-500 ease-smooth sm:w-[380px] sm:p-8 ${
        active ? `${tone.border} bg-white/[0.05]` : 'border-white/8 bg-white/[0.02]'
      }`}
      style={active ? { boxShadow: `0 40px 90px -50px ${tone.glow.replace('0.18', '0.9')}` } : undefined}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition-opacity duration-700"
        style={{ background: `radial-gradient(circle, ${tone.glow}, transparent 70%)`, opacity: active ? 1 : 0 }}
      />

      <div className="relative">
        <div className="flex items-center gap-3">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border font-mono text-[11px] font-bold transition-colors duration-500"
            style={{
              borderColor: active ? `${tone.dot}66` : 'rgba(255,255,255,0.1)',
              color: active ? tone.dot : '#64748b',
              background: active ? `${tone.dot}14` : 'transparent',
            }}
          >
            {item.step}
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full transition-all duration-500"
            style={{
              background: active ? tone.dot : '#334155',
              boxShadow: active ? `0 0 14px ${tone.dot}` : 'none',
            }}
          />
        </div>

        <h3
          className={`mt-5 font-display text-[clamp(1.15rem,2.2vw,1.5rem)] font-bold leading-tight tracking-tight transition-colors duration-500 ${
            active ? 'text-white' : 'text-slate-300'
          }`}
        >
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.text}</p>
      </div>

      <div className="relative mt-8 flex items-center gap-2">
        <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] ${active ? tone.text : 'text-slate-700'}`}>
          stage {index + 1} / {journey.length}
        </span>
      </div>
    </article>
  )
}

/** Scroll-driven horizontal rail — the section pins while the track slides. */
function HorizontalJourney() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const [active, setActive] = useState(0)

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, [0, 1], [0, -distance])
  const lineScale = useTransform(smooth, [0, 1], [0.04, 1])

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 64))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useMotionValueEvent(smooth, 'change', (v) => {
    const next = Math.min(journey.length - 1, Math.max(0, Math.round(v * (journey.length - 1))))
    setActive(next)
  })

  const activeTone = TONE[journey[active]?.tone] ?? TONE.cyan

  return (
    // The pin lasts exactly as long as the rail needs to travel, so one pixel
    // of scrolling moves the cards roughly one pixel. A fixed height (this was
    // 420vh) means scrolling three screens to move the track a thousand pixels,
    // which reads as a frozen page rather than a horizontal one.
    <div
      ref={wrapRef}
      className="relative"
      style={{ height: distance ? `calc(100vh + ${distance}px)` : '100vh' }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* background responds to the active stage */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-1000"
          style={{ background: `radial-gradient(60% 50% at 50% 50%, ${activeTone.glow}, transparent 70%)` }}
        />

        <div className="shell relative z-10 pb-10">
          <SectionHeading
            index="03"
            eyebrow="Engineering Journey"
            title="How the work"
            accentWord="expanded."
            lede="Each stage built on the one before it — from application development, into AI integration, into document engineering and automation."
            accent="violet"
          />
        </div>

        {/* Progress. Deliberately loud: while the section is pinned the page
            stops moving vertically, and without an obvious "2 of 6" plus a
            filling bar people read that as the end of the document. */}
        <div className="shell relative z-10 mb-6">
          <div className="mb-3 flex items-end justify-between gap-4">
            <p className="flex items-baseline gap-2 font-mono text-2xs uppercase tracking-[0.18em] text-slate-500">
              <span className="text-lg font-bold leading-none text-white">
                {String(active + 1).padStart(2, '0')}
              </span>
              <span className="text-slate-600">/ {String(journey.length).padStart(2, '0')}</span>
              <span className="ml-1 hidden sm:inline">{journey[active]?.title}</span>
            </p>

            <p className="flex shrink-0 items-center gap-2 font-mono text-2xs uppercase tracking-[0.18em] text-slate-500">
              {active < journey.length - 1 ? 'keep scrolling' : 'section complete'}
              <ArrowRight
                className={`h-3.5 w-3.5 ${active < journey.length - 1 ? 'text-cyan-400 motion-safe:animate-float-y' : 'text-slate-700'}`}
                aria-hidden="true"
              />
            </p>
          </div>

          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500"
              style={{ scaleX: lineScale, transformOrigin: 'left' }}
            />
          </div>

          <div className="mt-2 flex justify-between">
            {journey.map((item, i) => (
              <span
                key={item.step}
                className="h-1.5 w-1.5 rounded-full transition-all duration-500"
                style={{
                  background: i <= active ? (TONE[item.tone] ?? TONE.cyan).dot : '#1e293b',
                  boxShadow: i === active ? `0 0 12px ${(TONE[item.tone] ?? TONE.cyan).dot}` : 'none',
                  transform: i === active ? 'scale(1.5)' : 'scale(1)',
                }}
              />
            ))}
          </div>
        </div>

        {/* the rail itself */}
        <motion.div ref={trackRef} style={{ x }} className="flex gap-5 pl-[var(--shell-x)] pr-16 will-change-transform">
          {journey.map((item, i) => (
            <StepCard key={item.step} item={item} index={i} active={i === active} />
          ))}
        </motion.div>

        {/* Once the rail is spent, say plainly that the page carries on —
            this is the moment people would otherwise assume it had ended. */}
        <div className="shell relative z-10 mt-8 h-6">
          <motion.p
            animate={{ opacity: active >= journey.length - 1 ? 1 : 0.55 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.2em] text-slate-500"
          >
            {active >= journey.length - 1 ? (
              <>
                Continue to Experience
                <ArrowDown className="h-3.5 w-3.5 text-cyan-400 motion-safe:animate-float-y" aria-hidden="true" />
              </>
            ) : (
              <>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                the rail advances as you scroll
              </>
            )}
          </motion.p>
        </div>
      </div>
    </div>
  )
}

/** Vertical equivalent for small screens and reduced-motion visitors. */
function VerticalJourney() {
  return (
    <div className="section-pad shell relative">
      <SectionHeading
        index="03"
        eyebrow="Engineering Journey"
        title="How the work"
        accentWord="expanded."
        lede="Each stage built on the one before it — from application development, into AI integration, into document engineering and automation."
        accent="violet"
      />

      <ol className="relative mt-12 space-y-4 border-l border-white/10 pl-6">
        {journey.map((item, i) => {
          const tone = TONE[item.tone] ?? TONE.cyan
          return (
            <Reveal as="li" key={item.step} from="up" delay={i * 0.05} className="relative">
              <span
                className="absolute -left-[31px] top-5 h-2.5 w-2.5 rounded-full ring-4 ring-ink-950"
                style={{ background: tone.dot, boxShadow: `0 0 14px ${tone.dot}` }}
              />
              <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-[11px] font-bold ${tone.text}`}>{item.step}</span>
                  <h3 className="font-display text-base font-bold tracking-tight text-white">{item.title}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.text}</p>
              </div>
            </Reveal>
          )
        })}
      </ol>
    </div>
  )
}

export default function Journey() {
  const mobile = useIsMobile()
  const reduced = useReducedMotion()

  return (
    <section aria-labelledby="journey-heading" className="relative">
      <SectionGlow tone="violet" className="right-[-8%] top-[20%] h-[50vh] w-[50vh]" />
      <h2 id="journey-heading" className="sr-only">
        Engineering journey
      </h2>
      {mobile || reduced ? <VerticalJourney /> : <HorizontalJourney />}
    </section>
  )
}
