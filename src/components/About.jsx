import { BrainCircuit, Compass, Layers, Timer } from 'lucide-react'
import Stage from './3d/Stage'
import { AboutObject } from './3d/lazy'
import { FlowFallback } from './3d/Fallbacks'
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { tenure } from '../data/tenure'
import { aboutArchitecture, stackCaption } from '../data/stack'
import { useRenderTier } from '../hooks/useEnvironment'

const FACTS = [
  { icon: Compass, label: 'Current Role', value: 'Junior Software Developer', tone: 'text-acc-cyan' },
  { icon: Timer, label: 'Experience', value: tenure.exact, tone: 'text-acc-blue' },
  { icon: Layers, label: 'Focus', value: 'Full-Stack Development', tone: 'text-acc-violet' },
  { icon: BrainCircuit, label: 'Exploring', value: 'Machine Learning & AI', tone: 'text-acc-magenta' },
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
            <div className="relative mx-auto aspect-square w-full max-w-[440px]">
              <Stage
                className="absolute inset-0"
                camera={{ position: [0, 0, 11.2], fov: 45 }}
                fallback={<FlowFallback architecture={aboutArchitecture} />}
              >
                <AboutObject tier={tier} />
              </Stage>

              {/* The scene labels its own layers, so this only has to name what
                  the whole thing is and hint that it responds to hover. */}
              <p
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-dim"
              >
                {stackCaption}
                {tier !== 'none' && <span className="text-dim/70"> · hover a node</span>}
                
              </p>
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
              <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  I'm a Junior Software Developer focused on building practical software systems that solve real
                  problems. My work spans full-stack development, automation, document processing, web scraping and
                  AI-powered applications.
                </p>
                <p>
                  I primarily work with{' '}
                  <span className="font-medium text-fg/90">Python, Django, React, FastAPI and Flutter</span>, while
                  continuously expanding my knowledge in Machine Learning, Deep Learning, Computer Vision and AI
                  engineering.
                </p>
                <p>
                  The four systems in my portfolio are all in real, day-to-day use — a face-verified IT asset system, an assessment platform with a
                  locally hosted model, a multi-tenant platform that automates court case tracking across four High
                  Courts, and a document-processing platform on web and mobile. Each one started from a workflow
                  that was slow, manual or hard to track.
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
                    <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-faint">{label}</p>
                    <p className="mt-1.5 font-display text-[15px] font-bold leading-snug text-fg">{value}</p>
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
