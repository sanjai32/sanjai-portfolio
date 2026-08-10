import { RevealGroup, RevealItem } from './ui/Reveal'
import TiltCard from './ui/TiltCard'
import { highlights } from '../data/experience'

const TONE = {
  cyan: { text: 'text-cyan-300', ring: 'group-hover:border-cyan-400/40', glow: 'rgba(34,211,238,0.16)' },
  blue: { text: 'text-blue-300', ring: 'group-hover:border-blue-400/40', glow: 'rgba(59,130,246,0.16)' },
  violet: { text: 'text-violet-300', ring: 'group-hover:border-violet-400/40', glow: 'rgba(139,92,246,0.16)' },
  magenta: { text: 'text-fuchsia-300', ring: 'group-hover:border-fuchsia-400/40', glow: 'rgba(217,70,239,0.16)' },
}

/**
 * Qualitative highlights only — every value here is one Sanjai supplied.
 * No invented user counts, uptime figures or percentage improvements.
 */
export default function Highlights() {
  return (
    <section aria-label="Professional highlights" className="relative pb-4 pt-2">
      <div className="shell">
        <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" stagger={0.08}>
          {highlights.map((item) => {
            const tone = TONE[item.tone] ?? TONE.cyan
            return (
              <RevealItem key={item.label}>
                <TiltCard
                  className={`group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-5 backdrop-blur-sm transition-colors duration-500 sm:p-6 ${tone.ring}`}
                  intensity={6}
                  lift={8}
                >
                  {/* corner bloom */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${tone.glow}, transparent 70%)` }}
                  />
                  <div
                    className={`font-display text-[clamp(1.35rem,3vw,1.85rem)] font-extrabold leading-none tracking-tight ${tone.text}`}
                  >
                    {item.value}
                  </div>
                  <p className="mt-3 text-[13px] leading-snug text-slate-400">{item.label}</p>
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-px w-full bg-gradient-to-r from-white/15 to-transparent"
                  />
                </TiltCard>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
