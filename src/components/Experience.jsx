import { Briefcase, CircleDot } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { experience } from '../data/experience'
import { tenure } from '../data/tenure'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-pad relative">
      <SectionGlow tone="blue" className="left-[-8%] top-[18%] h-[46vh] w-[46vh]" />

      <div className="shell relative">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Applications that are"
          accentWord="actually in use."
          lede={`${tenure.short} of professional development work — building and maintaining systems that people depend on day to day.`}
          accent="blue"
        />

        <div className="mt-14 space-y-8">
          {experience.map((role) => (
            <Reveal key={role.role} from="up">
              <TiltCard
                className="group relative overflow-hidden rounded-3xl glass hairline p-6 sm:p-9 lg:p-11"
                intensity={4}
                lift={6}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_70%)] blur-3xl"
                />

                {/* Header */}
                <div className="relative flex flex-wrap items-start justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line/15 bg-gradient-to-br from-blue-500/20 to-violet-600/20">
                      <Briefcase className="h-5 w-5 text-acc-blue" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.25rem,2.6vw,1.7rem)] font-bold leading-tight tracking-tight text-fg">
                        {role.role}
                      </h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
                        <span className="font-medium text-body">{role.company}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-700" />
                        <span className="font-mono text-2xs uppercase tracking-[0.14em] text-faint">
                          {role.period}
                        </span>
                      </p>
                    </div>
                  </div>

                  {role.current && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-1.5 font-mono text-2xs uppercase tracking-[0.16em] text-acc-emerald">
                      <span className="relative flex h-1.5 w-1.5 items-center justify-center">
                        <span className="absolute h-3 w-3 rounded-full bg-acc-emerald/20" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-acc-emerald shadow-[0_0_8px_currentColor]" />
                      </span>
                      Current
                    </span>
                  )}
                </div>

                <p className="relative mt-6 max-w-3xl text-[15px] leading-relaxed text-muted">{role.intro}</p>

                {/* Responsibilities */}
                <RevealGroup className="relative mt-9 grid gap-x-8 gap-y-1 sm:grid-cols-2" stagger={0.04}>
                  {role.responsibilities.map((item) => (
                    <RevealItem key={item.label}>
                      <div className="group/item flex gap-3 rounded-xl px-3 py-3 transition-colors duration-300 hover:bg-line/[0.035]">
                        <CircleDot
                          className="mt-[3px] h-3.5 w-3.5 shrink-0 text-acc-cyan/70 transition-colors duration-300 group-hover/item:text-acc-cyan"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-relaxed text-muted">
                          <span className="font-semibold text-fg/90">{item.label}</span>
                          <span className="text-dim"> — </span>
                          {item.text}
                        </p>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>

                {/* Stack */}
                <div className="relative mt-8 border-t border-line/10 pt-6">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">Working with</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {role.stack.map((tech) => (
                      <li key={tech}>
                        <span className="chip">{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
