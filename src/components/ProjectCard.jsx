import { ArrowUpRight, Circle } from 'lucide-react'
import TiltCard from './ui/TiltCard'
import { PROJECT_ART } from './ProjectArt'

const ACCENT = {
  magenta: {
    text: 'text-acc-magenta',
    num: 'from-fuchsia-300/90 to-fuchsia-500/20',
    border: 'group-hover:border-fuchsia-400/35',
    glow: 'rgba(217,70,239,0.55)',
    dot: '#D946EF',
  },
  cyan: {
    text: 'text-acc-cyan',
    num: 'from-cyan-300/90 to-cyan-500/20',
    border: 'group-hover:border-cyan-400/35',
    glow: 'rgba(34,211,238,0.55)',
    dot: '#22D3EE',
  },
  violet: {
    text: 'text-acc-violet',
    num: 'from-violet-300/90 to-violet-500/20',
    border: 'group-hover:border-violet-400/35',
    glow: 'rgba(139,92,246,0.55)',
    dot: '#8B5CF6',
  },
  blue: {
    text: 'text-acc-blue',
    num: 'from-blue-300/90 to-blue-500/20',
    border: 'group-hover:border-blue-400/35',
    glow: 'rgba(59,130,246,0.55)',
    dot: '#3B82F6',
  },
}

export default function ProjectCard({ project, onOpen, flip = false }) {
  const accent = ACCENT[project.accent] ?? ACCENT.cyan
  const Art = PROJECT_ART[project.id]

  // Prefer the curated headline list; the flattened fallback surfaces whatever
  // happens to come first in `stack`, which is rarely the interesting part.
  const all = Object.values(project.stack).flat()
  const chips = project.cardStack ?? all.slice(0, 7)
  const remaining = all.length - chips.length

  return (
    <TiltCard
      className={`group relative overflow-hidden rounded-3xl border border-line/10 bg-line/[0.025] p-5 transition-colors duration-500 sm:p-7 lg:p-9 ${accent.border}`}
      intensity={5}
      lift={10}
    >
      {/* hover bloom */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full opacity-0 blur-[70px] transition-opacity duration-700 group-hover:opacity-60"
        style={{ background: `radial-gradient(circle, ${accent.glow}, transparent 70%)` }}
      />

      <div
        className={`relative grid gap-7 lg:items-center lg:gap-10 ${
          flip ? 'lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]'
        }`}
      >
        {/* ── Art ── */}
        <div className={`h-[230px] sm:h-[290px] ${flip ? 'lg:order-last' : ''}`}>{Art && <Art />}</div>

        {/* ── Copy ── */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`bg-gradient-to-b bg-clip-text font-display text-3xl font-extrabold leading-none tracking-tighter text-transparent sm:text-4xl ${accent.num}`}
            >
              {project.number}
            </span>
            <span className="h-4 w-px bg-line/15" />
            <span className={`font-mono text-2xs uppercase tracking-[0.14em] ${accent.text}`}>{project.category}</span>
          </div>

          <h3 className="mt-4 font-display text-[clamp(1.35rem,3vw,2rem)] font-bold leading-[1.12] tracking-tight text-fg">
            {project.title}
          </h3>

          <p className="mt-2.5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
            <Circle className="h-2 w-2 fill-current" style={{ color: accent.dot }} aria-hidden="true" />
            {project.status}
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">{project.summary}</p>

          {/* qualitative highlights — no invented numbers */}
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.highlights.map((h) => (
              <li key={h}>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line/12 bg-line/[0.035] px-2.5 py-1.5 text-[11px] font-medium text-body">
                  <span className="h-1 w-1 rounded-full" style={{ background: accent.dot }} />
                  {h}
                </span>
              </li>
            ))}
          </ul>

          {/* stack */}
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {chips.map((tech) => (
              <li key={tech}>
                <span className="chip">{tech}</span>
              </li>
            ))}
            {remaining > 0 && (
              <li>
                <span className="chip border-dashed">+{remaining} more</span>
              </li>
            )}
          </ul>

          <button
            type="button"
            onClick={() => onOpen(project.id)}
            className="btn-primary group/cta mt-8"
            aria-label={`View case study for ${project.title}`}
          >
            View Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </TiltCard>
  )
}
