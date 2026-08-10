import SectionHeading from './ui/SectionHeading'
import { RevealGroup, RevealItem } from './ui/Reveal'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { buildProcess } from '../data/experience'

const TONES = [
  { dot: '#22D3EE', text: 'text-cyan-300', glow: 'rgba(34,211,238,0.2)' },
  { dot: '#3B82F6', text: 'text-blue-300', glow: 'rgba(59,130,246,0.2)' },
  { dot: '#6366F1', text: 'text-indigo-300', glow: 'rgba(99,102,241,0.2)' },
  { dot: '#8B5CF6', text: 'text-violet-300', glow: 'rgba(139,92,246,0.2)' },
  { dot: '#D946EF', text: 'text-fuchsia-300', glow: 'rgba(217,70,239,0.2)' },
]

export default function HowIBuild() {
  return (
    <section aria-labelledby="process-heading" className="section-pad relative">
      <SectionGlow tone="cyan" className="right-[-6%] top-[20%] h-[44vh] w-[44vh]" />

      <div className="shell relative">
        <SectionHeading
          index="08"
          eyebrow="How I Build Software"
          title="Start from the workflow,"
          accentWord="not the feature list."
          accent="cyan"
        />

        <RevealGroup className="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5" stagger={0.07}>
          {buildProcess.map((step, i) => {
            const tone = TONES[i % TONES.length]
            return (
              <RevealItem key={step.step} className="h-full">
                <TiltCard
                  className="group relative h-full overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] p-6 transition-colors duration-500 hover:border-white/20"
                  intensity={13}
                  lift={18}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${tone.glow}, transparent 70%)` }}
                  />

                  {/* connector to the next card */}
                  {i < buildProcess.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-[7px] top-1/2 hidden h-px w-3.5 bg-white/12 lg:block"
                    />
                  )}

                  <div className="relative flex items-center gap-2.5">
                    <span className={`font-mono text-2xl font-extrabold leading-none ${tone.text} opacity-70`}>
                      {step.step}
                    </span>
                    <span
                      className="h-1 w-1 rounded-full transition-all duration-500 group-hover:scale-150"
                      style={{ background: tone.dot, boxShadow: `0 0 10px ${tone.dot}` }}
                    />
                  </div>

                  <h3 className="relative mt-5 font-display text-lg font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="relative mt-2.5 text-[13px] leading-relaxed text-slate-400">{step.text}</p>

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: `linear-gradient(90deg, ${tone.dot}, transparent)` }}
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
