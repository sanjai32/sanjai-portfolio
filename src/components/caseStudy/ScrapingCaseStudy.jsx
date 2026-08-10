import { Bot, ScanLine, Workflow } from 'lucide-react'
import ArchitectureViewer from '../ArchitectureViewer'
import Stage from '../3d/Stage'
import { ScrapingScene } from '../3d/lazy'
import { BrowserFallback } from '../3d/Fallbacks'
import Reveal from '../ui/Reveal'
import { Block, Contribution, Features, Note, ProblemSolution, StackGrid } from './parts'
import { useRenderTier } from '../../hooks/useEnvironment'

const PILLARS = [
  {
    icon: Bot,
    title: 'Selenium',
    text: 'Browser automation, website navigation, form interaction and data extraction — driving a real browser through the whole run.',
    tone: 'text-cyan-300',
  },
  {
    icon: ScanLine,
    title: 'OCR',
    text: 'PaddleOCR and EasyOCR handle image and CAPTCHA steps, picked according to what performs better on the image at hand.',
    tone: 'text-fuchsia-300',
  },
  {
    icon: Workflow,
    title: 'Django + React',
    text: 'Django REST APIs orchestrate each run; the React dashboard is where input goes in and results come back.',
    tone: 'text-blue-300',
  },
]

export default function ScrapingCaseStudy({ project }) {
  const tier = useRenderTier()

  return (
    <div className="space-y-16">
      <Block index="01" title="Overview" accent="blue">
        <div className="grid gap-4 lg:grid-cols-3">
          {project.description.map((paragraph, i) => (
            <Reveal key={i} from="up" delay={i * 0.06}>
              <p className="text-sm leading-relaxed text-slate-400">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </Block>

      <Block index="02" title="Problem & solution" accent="blue">
        <ProblemSolution problem={project.problem} solution={project.solution} accent="blue" />
      </Block>

      {/* ── Automation run visual ── */}
      <Block index="03" title="The automated run" accent="blue">
        <div className="overflow-hidden rounded-3xl border border-white/8 bg-ink-900/40">
          <div className="relative h-[400px] sm:h-[460px]">
            <Stage
              priority
              lazyRootMargin="60px"
              dpr={[1, 1.5]}
              className="absolute inset-0"
              camera={{ position: [0, 0, 8.5], fov: 45 }}
              fallback={<BrowserFallback />}
            >
              <ScrapingScene tier={tier} />
            </Stage>

            <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-slate-700">
              abstract representation — no real website content is reproduced
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text, tone }) => (
            <Reveal key={title} from="up">
              <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" />
                <h4 className="mt-3.5 font-display text-[13px] font-bold text-white">{title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      <Block index="04" title="Interactive workflow" accent="blue">
        <ArchitectureViewer architecture={project.architecture} accent="blue" height="h-[600px]" />
      </Block>

      <Block index="05" title="What I built" accent="blue">
        <Contribution items={project.contribution} accent="blue" />
      </Block>

      <Block index="06" title="Key features" accent="blue">
        <Features items={project.features} />
      </Block>

      <Block index="07" title="Technology stack" accent="blue">
        <StackGrid stack={project.stack} />
      </Block>

      <Note>{project.note}</Note>
    </div>
  )
}
