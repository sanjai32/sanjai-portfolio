import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Layout, Server, Target } from 'lucide-react'
import Reveal from './ui/Reveal'
import { projectComparison } from '../data/projects'

const ACCENT = {
  magenta: { text: 'text-acc-magenta', dot: '#D946EF', glow: 'rgba(217,70,239,0.16)', border: 'border-fuchsia-400/35' },
  cyan: { text: 'text-acc-cyan', dot: '#22D3EE', glow: 'rgba(34,211,238,0.16)', border: 'border-cyan-400/35' },
  violet: { text: 'text-acc-violet', dot: '#8B5CF6', glow: 'rgba(139,92,246,0.16)', border: 'border-violet-400/35' },
  blue: { text: 'text-acc-blue', dot: '#3B82F6', glow: 'rgba(59,130,246,0.16)', border: 'border-blue-400/35' },
}

const ROWS = [
  { key: 'backend', label: 'Backend', icon: Server },
  { key: 'frontend', label: 'Frontend', icon: Layout },
  { key: 'focus', label: 'Main focus', icon: Target },
]

/**
 * The comparison the brief asked for — as linked panels rather than a
 * table, so it works on a phone and rewards hovering.
 */
export default function ProjectComparison({ onOpen }) {
  const [active, setActive] = useState(projectComparison[0].id)

  return (
    <div className="mt-16 lg:mt-24">
      <Reveal from="up">
        <div className="flex items-center gap-3">
          <span className="font-mono text-2xs tracking-[0.2em] text-dim/70">05.1</span>
          <h3 className="font-mono text-2xs uppercase tracking-[0.2em] text-muted">Side by side</h3>
          <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
        </div>
      </Reveal>

      <div className="mt-7 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {projectComparison.map((item, i) => {
          const accent = ACCENT[item.accent] ?? ACCENT.cyan
          const isActive = active === item.id

          return (
            <Reveal key={item.id} from="up" delay={i * 0.07}>
              <div
                onMouseEnter={() => setActive(item.id)}
                onFocus={() => setActive(item.id)}
                className={`group relative h-full overflow-hidden rounded-3xl border bg-line/[0.025] p-6 transition-all duration-500 ease-smooth ${
                  isActive ? `${accent.border} -translate-y-1 bg-line/[0.05]` : 'border-line/10'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl transition-opacity duration-700"
                  style={{ background: `radial-gradient(circle, ${accent.glow}, transparent 70%)`, opacity: isActive ? 1 : 0 }}
                />

                <div className="relative flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-all duration-500"
                    style={{
                      background: accent.dot,
                      boxShadow: isActive ? `0 0 12px ${accent.dot}` : 'none',
                    }}
                  />
                  <h4 className="font-display text-base font-bold tracking-tight text-fg">{item.project}</h4>
                </div>

                <dl className="relative mt-6 space-y-0">
                  {ROWS.map(({ key, label, icon: Icon }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-3 border-b border-line/[0.08] py-3 last:border-b-0"
                    >
                      <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {label}
                      </dt>
                      <dd
                        className={`text-right text-[13px] font-semibold transition-colors duration-500 ${
                          isActive ? accent.text : 'text-body'
                        }`}
                      >
                        {item[key]}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="relative mt-5 text-xs leading-relaxed text-faint">{item.signature}</p>

                <button
                  type="button"
                  onClick={() => onOpen?.(item.id)}
                  className="relative mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted transition-colors duration-200 hover:text-fg"
                >
                  Case study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {isActive && (
                  <motion.span
                    layoutId="comparison-underline"
                    className="absolute inset-x-0 bottom-0 h-px"
                    style={{ background: `linear-gradient(90deg, transparent, ${accent.dot}, transparent)` }}
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
