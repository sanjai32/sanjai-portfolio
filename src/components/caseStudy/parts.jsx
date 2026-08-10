import { Check, Info, Lightbulb, Target, User } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'

const ACCENT_TEXT = {
  cyan: 'text-acc-cyan',
  violet: 'text-acc-violet',
  blue: 'text-acc-blue',
  magenta: 'text-acc-magenta',
}

/** Numbered block heading used throughout a case study. */
export function Block({ index, title, accent = 'cyan', children, className = '' }) {
  return (
    <section className={`relative ${className}`}>
      <Reveal from="up">
        <div className="flex items-center gap-3">
          <span className="font-mono text-2xs tracking-[0.2em] text-dim/70">{index}</span>
          <h3 className={`font-mono text-2xs uppercase tracking-[0.2em] ${ACCENT_TEXT[accent] ?? ACCENT_TEXT.cyan}`}>
            {title}
          </h3>
          <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
        </div>
      </Reveal>
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** Problem / solution pair. */
export function ProblemSolution({ problem, solution, accent = 'cyan' }) {
  const items = [
    { icon: Target, label: 'The problem', text: problem, tone: 'text-amber-300/90', border: 'border-amber-400/15' },
    {
      icon: Lightbulb,
      label: 'The solution',
      text: solution,
      tone: ACCENT_TEXT[accent] ?? ACCENT_TEXT.cyan,
      border: 'border-cyan-400/15',
    },
  ]
  return (
    <RevealGroup className="grid gap-4 md:grid-cols-2">
      {items.map(({ icon: Icon, label, text, tone, border }) => (
        <RevealItem key={label}>
          <div className={`h-full rounded-2xl border ${border} bg-line/[0.025] p-5 sm:p-6`}>
            <div className="flex items-center gap-2.5">
              <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" />
              <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">{label}</span>
            </div>
            <p className="mt-3.5 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

/** "What I built" list. */
export function Contribution({ items, accent = 'cyan' }) {
  return (
    <div className="rounded-2xl border border-line/10 bg-line/[0.025] p-5 sm:p-7">
      <div className="flex items-center gap-2.5">
        <User className={`h-4 w-4 ${ACCENT_TEXT[accent] ?? ACCENT_TEXT.cyan}`} aria-hidden="true" />
        <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">My contribution</span>
      </div>
      <RevealGroup className="mt-5 space-y-2.5" stagger={0.05}>
        {items.map((item) => (
          <RevealItem key={item}>
            <div className="flex gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/80" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">{item}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  )
}

/** Feature grid — flat list of {title, text}. */
export function Features({ items }) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
      {items.map((f) => (
        <RevealItem key={f.title}>
          <div className="group h-full rounded-xl border border-line/10 bg-line/[0.025] p-4 transition-colors duration-300 hover:border-line/25 hover:bg-line/[0.05]">
            <h4 className="font-display text-[13px] font-bold text-fg">{f.title}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-faint">{f.text}</p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

/** Grouped feature checklist — used by the PDF tool catalogue. */
export function FeatureGroups({ groups }) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
      {groups.map((group) => (
        <RevealItem key={group.title}>
          <div className="h-full rounded-2xl border border-line/10 bg-line/[0.025] p-5">
            <h4 className="font-display text-sm font-bold tracking-tight text-fg">{group.title}</h4>
            <ul className="mt-3.5 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-xs text-muted">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-violet-400/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

/** Stack, grouped by layer. */
export function StackGrid({ stack }) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
      {Object.entries(stack).map(([group, items]) => (
        <RevealItem key={group}>
          <div className="h-full rounded-2xl border border-line/10 bg-line/[0.025] p-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">{group}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li key={item}>
                  <span className="chip">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

/** Engine reference table with hover descriptions. */
export function EngineGrid({ engines }) {
  return (
    <RevealGroup className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.03}>
      {engines.map((engine) => (
        <RevealItem key={engine.name}>
          <div className="group relative h-full overflow-hidden rounded-xl border border-line/10 bg-line/[0.025] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-400/[0.05]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.25),transparent_70%)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="relative font-mono text-xs font-semibold tracking-tight text-fg">{engine.name}</p>
            <p className="relative mt-1.5 text-xs leading-relaxed text-faint">{engine.role}</p>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

/** Accuracy guardrail note. */
export function Note({ children }) {
  return (
    <Reveal from="up">
      <p className="flex items-start gap-2.5 rounded-xl border border-line/10 bg-line/[0.025] px-4 py-3 text-xs leading-relaxed text-faint">
        <Info className="mt-px h-3.5 w-3.5 shrink-0 text-dim" aria-hidden="true" />
        {children}
      </p>
    </Reveal>
  )
}

/** Horizontal pipeline strip. */
export function Pipeline({ steps, accent = 'violet' }) {
  return (
    <RevealGroup className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" stagger={0.05}>
      {steps.map((step, i) => (
        <RevealItem key={step.id}>
          <div className="group relative h-full rounded-xl border border-line/10 bg-line/[0.025] p-4 transition-colors duration-300 hover:border-line/25">
            <span className="font-mono text-[9px] tracking-[0.2em] text-dim/70">
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className={`mt-2 font-display text-[13px] font-bold text-fg`}>{step.label}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-faint">{step.text}</p>
            <span
              aria-hidden="true"
              className={`absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100 ${
                accent === 'violet' ? 'from-violet-400 to-transparent' : 'from-cyan-400 to-transparent'
              }`}
            />
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}
