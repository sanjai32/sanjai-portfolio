import { BrainCircuit, Compass, Layers, Timer } from 'lucide-react'
import Stage from './3d/Stage'
import { AboutObject } from './3d/lazy'
import { OrbitFallback } from './3d/Fallbacks'
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { useRenderTier } from '../hooks/useEnvironment'

const FACTS = [
  { icon: Compass, label: 'Current Role', value: 'Junior Software Developer', tone: 'text-cyan-300' },
  { icon: Timer, label: 'Experience', value: '~1 Year', tone: 'text-blue-300' },
  { icon: Layers, label: 'Focus', value: 'Full-Stack Development', tone: 'text-violet-300' },
  { icon: BrainCircuit, label: 'Exploring', value: 'Machine Learning & AI', tone: 'text-fuchsia-300' },
]

export default function About() {
  const tier = useRenderTier()

  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad relative">
      <SectionGlow tone="cyan" className="left-[-6%] top-[12%] h-[46vh] w-[46vh]" />

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
          {/* ── 3D object ── */}
          <Reveal from="left" className="order-last lg:order-first">
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              <Stage
                className="absolute inset-0"
                camera={{ position: [0, 0, 10], fov: 45 }}
                fallback={
                  <OrbitFallback
                    items={[{ name: 'Data' }, { name: 'Logic' }, { name: 'API' }, { name: 'UI' }]}
                    label="system"
                  />
                }
              >
                <AboutObject tier={tier} />
              </Stage>

              {/* orbit legend */}
              <ul
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600"
              >
                {[
                  ['bg-cyan-400', 'data'],
                  ['bg-blue-400', 'logic'],
                  ['bg-violet-400', 'interface'],
                ].map(([dot, label]) => (
                  <li key={label} className="flex items-center gap-1.5">
                    <span className={`h-1 w-1 rounded-full ${dot}`} />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* ── Copy ── */}
          <div>
            <SectionHeading
              index="01"
              eyebrow="About"
              title="I build practical software that"
              accentWord="solves real problems."
              accent="cyan"
            />

            <Reveal from="up" delay={0.1}>
              <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-slate-400">
                <p>
                  I'm a Junior Software Developer focused on building practical software systems that solve real
                  problems. My work spans full-stack development, automation, document processing, web scraping and
                  AI-powered applications.
                </p>
                <p>
                  I primarily work with{' '}
                  <span className="font-medium text-slate-200">Python, Django, React, FastAPI and Flutter</span>, while
                  continuously expanding my knowledge in Machine Learning, Deep Learning, Computer Vision and AI
                  engineering.
                </p>
                <p>
                  The three systems in my portfolio are all internal applications in real use — an assessment platform
                  with a locally hosted model, a document-processing platform on web and mobile, and an automated data
                  extraction system. Each one started from a workflow someone was doing by hand.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="mt-9 grid grid-cols-2 gap-3 sm:gap-4">
              {FACTS.map(({ icon: Icon, label, value, tone }) => (
                <RevealItem key={label}>
                  <TiltCard
                    className="group h-full overflow-hidden rounded-2xl glass hairline p-4 sm:p-5"
                    intensity={7}
                    lift={10}
                  >
                    <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" />
                    <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                    <p className="mt-1.5 font-display text-[15px] font-bold leading-snug text-white">{value}</p>
                  </TiltCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
