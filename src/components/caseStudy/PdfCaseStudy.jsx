import { useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { Layers3, Smartphone, Wallet } from 'lucide-react'
import ArchitectureViewer from '../ArchitectureViewer'
import Stage from '../3d/Stage'
import { PdfScene } from '../3d/lazy'
import { StackFallback } from '../3d/Fallbacks'
import Reveal from '../ui/Reveal'
import { Block, Contribution, EngineGrid, FeatureGroups, Pipeline, ProblemSolution, StackGrid } from './parts'
import { useRenderTier } from '../../hooks/useEnvironment'

const CALLOUTS = [
  {
    icon: Wallet,
    title: 'Built instead of bought',
    text: 'The platform exists so common document work does not depend on expensive premium PDF services.',
  },
  {
    icon: Smartphone,
    title: 'Web and mobile',
    text: 'A browser client and a Flutter app, both talking to the same FastAPI backend.',
  },
  {
    icon: Layers3,
    title: 'Large file support',
    text: 'Upload, processing and download paths all designed around large PDFs.',
  },
]

export default function PdfCaseStudy({ project, scrollRef }) {
  const tier = useRenderTier()
  const stackRef = useRef(null)
  const spreadRef = useRef(0)

  // The sheet stack fans apart as this block travels up the modal viewport.
  const { scrollYProgress } = useScroll({
    target: stackRef,
    container: scrollRef,
    offset: ['start end', 'end start'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const t = (v - 0.15) / 0.4
    spreadRef.current = Math.min(1, Math.max(0, t))
  })

  return (
    <div className="space-y-16">
      <Block index="01" title="Overview" accent="violet">
        <div className="grid gap-4 lg:grid-cols-3">
          {project.description.map((paragraph, i) => (
            <Reveal key={i} from="up" delay={i * 0.06}>
              <p className="text-sm leading-relaxed text-slate-400">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {CALLOUTS.map(({ icon: Icon, title, text }) => (
            <Reveal key={title} from="up">
              <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <Icon className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <h4 className="mt-3.5 font-display text-[13px] font-bold text-white">{title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      <Block index="02" title="Problem & solution" accent="violet">
        <ProblemSolution problem={project.problem} solution={project.solution} accent="violet" />
      </Block>

      {/* ── Scroll-driven document stack ── */}
      <div ref={stackRef}>
        <Block index="03" title="Document pipeline" accent="violet">
          <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-ink-900/40">
            <div className="relative h-[420px] sm:h-[480px]">
              <Stage
                priority
                lazyRootMargin="60px"
                dpr={[1, 1.5]}
                className="absolute inset-0"
                camera={{ position: [0, 0, 9], fov: 45 }}
                fallback={<StackFallback />}
              >
                <PdfScene engines={project.engines} spreadRef={spreadRef} tier={tier} />
              </Stage>

              {tier !== 'none' && (
                <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-slate-700">
                  scroll to separate the layers · hover an engine
                </p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <Pipeline steps={project.pipeline} accent="violet" />
          </div>
        </Block>
      </div>

      <Block index="04" title="Interactive architecture" accent="violet">
        <ArchitectureViewer architecture={project.architecture} accent="violet" height="h-[560px]" />
      </Block>

      <Block index="05" title="Processing engines" accent="violet">
        <p className="-mt-2 mb-5 max-w-2xl text-sm leading-relaxed text-slate-500">
          No single library covers everything a PDF platform needs. Each operation is routed to the engine that
          handles it best — hover any card for what it is responsible for.
        </p>
        <EngineGrid engines={project.engines} />
      </Block>

      <Block index="06" title="Tool catalogue" accent="violet">
        <FeatureGroups groups={project.featureGroups} />
      </Block>

      <Block index="07" title="What I built" accent="violet">
        <Contribution items={project.contribution} accent="violet" />
      </Block>

      <Block index="08" title="Technology stack" accent="violet">
        <StackGrid stack={project.stack} />
      </Block>
    </div>
  )
}
