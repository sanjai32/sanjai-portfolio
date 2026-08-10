import { forwardRef, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Orbit, X } from 'lucide-react'
import Stage from './3d/Stage'
import { TechUniverse } from './3d/lazy'
import { OrbitFallback } from './3d/Fallbacks'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { techCategories } from '../data/technologies'
import { site } from '../data/site'
import { useIsTouch, useRenderTier } from '../hooks/useEnvironment'

const ACCENT = {
  cyan: { text: 'text-cyan-300', dot: '#22D3EE', chip: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200' },
  blue: { text: 'text-blue-300', dot: '#3B82F6', chip: 'border-blue-400/35 bg-blue-400/10 text-blue-200' },
  violet: { text: 'text-violet-300', dot: '#8B5CF6', chip: 'border-violet-400/35 bg-violet-400/10 text-violet-200' },
  magenta: {
    text: 'text-fuchsia-300',
    dot: '#D946EF',
    chip: 'border-fuchsia-400/35 bg-fuchsia-400/10 text-fuchsia-200',
  },
}

/**
 * Card for one technology — lifts in 3D and reveals how it is used.
 * forwardRef is required: AnimatePresence's popLayout mode measures the
 * outgoing child, which means it needs a ref onto a real DOM node.
 */
const TechCard = forwardRef(function TechCard({ tech, accent, onOpen, index }, ref) {
  const tone = ACCENT[accent] ?? ACCENT.cyan
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.02, 0.3), ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard className="group h-full" intensity={11} lift={16}>
        <button
          type="button"
          onClick={() => onOpen(tech)}
          className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025] p-4 text-left transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: `radial-gradient(circle, ${tone.dot}33, transparent 70%)` }}
          />

          <div className="relative flex items-start justify-between gap-2">
            <span className="font-display text-[13px] font-bold leading-tight tracking-tight text-white">
              {tech.name}
            </span>
            <span
              className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 group-hover:scale-150"
              style={{ background: tone.dot, boxShadow: `0 0 8px ${tone.dot}` }}
            />
          </div>

          {tech.learning && (
            <span className="relative mt-2 inline-flex w-fit items-center rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">
              learning
            </span>
          )}

          <p className="relative mt-2.5 line-clamp-3 text-[11px] leading-relaxed text-slate-500 transition-colors duration-300 group-hover:text-slate-400">
            {tech.use}
          </p>

          <span
            aria-hidden="true"
            className="relative mt-auto block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-current to-transparent pt-3 transition-transform duration-500 group-hover:scale-x-100"
            style={{ color: tone.dot }}
          />
        </button>
      </TiltCard>
    </motion.div>
  )
})

/** Detail modal opened by clicking a card. */
function TechModal({ tech, onClose }) {
  const tone = ACCENT[tech?.accent] ?? ACCENT.cyan
  return (
    <AnimatePresence>
      {tech && (
        <motion.div
          className="fixed inset-0 z-[65] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${tech.name} details`}
        >
          <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-xl" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl glass-strong p-6 sm:p-7"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
              style={{ background: `radial-gradient(circle, ${tone.dot}30, transparent 70%)` }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className={`font-mono text-2xs uppercase tracking-[0.18em] ${tone.text}`}>{tech.category}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white">{tech.name}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">How I use it</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{tech.use}</p>
            </div>

            {tech.projects?.length > 0 && (
              <div className="relative mt-6 border-t border-white/8 pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">Used in</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tech.projects.map((p) => (
                    <li key={p}>
                      <span className={`inline-flex rounded-lg border px-2.5 py-1 text-[11px] font-medium ${tone.chip}`}>
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function TechStack() {
  const tier = useRenderTier()
  const touch = useIsTouch()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [hovered3d, setHovered3d] = useState(null)

  const visible = useMemo(() => {
    const cats = filter === 'all' ? techCategories : techCategories.filter((c) => c.id === filter)
    return cats.flatMap((c) => c.items.map((t) => ({ ...t, accent: c.accent, category: c.label, categoryId: c.id })))
  }, [filter])

  return (
    <section id="stack" aria-labelledby="stack-heading" className="section-pad relative">
      <SectionGlow tone="blue" className="left-1/2 top-[10%] h-[60vh] w-[60vh] -translate-x-1/2" />

      <div className="shell relative">
        <SectionHeading
          index="06"
          eyebrow="Tech Stack"
          title="The tools behind"
          accentWord="the systems."
          lede="Everything here is something I've used in professional work. No proficiency bars — just what each one does in my projects."
          accent="blue"
          align="center"
        />

        {/* ── 3D ecosystem ── */}
        <Reveal from="up" delay={0.1}>
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/8 bg-ink-900/40">
            <div className="relative h-[400px] sm:h-[480px] lg:h-[540px]">
              {/* Narrow viewports need the camera further back: the ring is
                  as wide as it is tall, so a phone crops it horizontally. */}
              <Stage
                className="absolute inset-0"
                camera={{ position: [0, 0, tier === 'light' ? 17 : 14.5], fov: 45 }}
                fallback={
                  <div className="flex h-full items-center justify-center p-8">
                    <OrbitFallback items={techCategories.map((c) => ({ name: c.label }))} label="stack" />
                  </div>
                }
              >
                <TechUniverse tier={tier} onHoverChange={setHovered3d} />
              </Stage>

              {tier !== 'none' && (
                <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/8 bg-ink-950/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  {site.name.split(' ')[0]} · core
                </span>
              )}

              {/* hover read-out */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4">
                <AnimatePresence mode="wait">
                  {hovered3d ? (
                    <motion.div
                      key={hovered3d.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.22 }}
                      className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-ink-950/92 p-4 backdrop-blur-xl"
                    >
                      <p className="font-display text-sm font-bold text-white">{hovered3d.name}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{hovered3d.use}</p>
                      {hovered3d.projects?.length > 0 && (
                        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-600">
                          {hovered3d.projects.join(' · ')}
                        </p>
                      )}
                    </motion.div>
                  ) : (
                    tier !== 'none' && (
                      <motion.p
                        key="hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center font-mono text-[9px] uppercase tracking-[0.2em] text-slate-700"
                      >
                        <Orbit className="mr-1.5 inline h-3 w-3" aria-hidden="true" />
                        {touch ? 'drag to rotate · tap a satellite' : 'drag to rotate · hover a satellite'}
                      </motion.p>
                    )
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Filters ── */}
        <Reveal from="up" delay={0.05}>
          <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
            {[{ id: 'all', label: 'All' }, ...techCategories].map((cat) => {
              const isActive = filter === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  aria-pressed={isActive}
                  className={`relative shrink-0 rounded-xl px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-filter"
                      className="absolute inset-0 -z-10 rounded-xl border border-white/12 bg-white/[0.07]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {cat.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* ── Card wall ── */}
        <motion.div
          layout
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((tech, i) => (
              <TechCard key={tech.name} tech={tech} accent={tech.accent} onOpen={setSelected} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <TechModal tech={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
