import { Eye, EyeOff, ServerCog } from 'lucide-react'
import ArchitectureViewer from '../ArchitectureViewer'
import Reveal from '../ui/Reveal'
import { Block, Contribution, Features, Note, ProblemSolution, StackGrid } from './parts'

const MODES = [
  {
    icon: EyeOff,
    title: 'Unproctored',
    text: 'Candidates complete the assessment without active monitoring.',
    tone: 'text-slate-300',
    border: 'border-white/10',
  },
  {
    icon: Eye,
    title: 'Proctored',
    text: 'The assessment runs with monitoring functionality enabled, backed by a trained monitoring model.',
    tone: 'text-violet-300',
    border: 'border-violet-400/25',
  },
]

export default function AssessmentCaseStudy({ project }) {
  return (
    <div className="space-y-16">
      {/* Overview */}
      <Block index="01" title="Overview" accent="cyan">
        <div className="grid gap-4 lg:grid-cols-3">
          {project.description.map((paragraph, i) => (
            <Reveal key={i} from="up" delay={i * 0.06}>
              <p className="text-sm leading-relaxed text-slate-400">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* Problem / solution */}
      <Block index="02" title="Problem & solution" accent="cyan">
        <ProblemSolution problem={project.problem} solution={project.solution} accent="cyan" />
      </Block>

      {/* Assessment modes */}
      <Block index="03" title="Assessment modes" accent="cyan">
        <div className="grid gap-4 md:grid-cols-2">
          {MODES.map(({ icon: Icon, title, text, tone, border }) => (
            <Reveal key={title} from="up">
              <div className={`h-full rounded-2xl border ${border} bg-white/[0.02] p-6`}>
                <Icon className={`h-5 w-5 ${tone}`} aria-hidden="true" />
                <h4 className="mt-4 font-display text-lg font-bold tracking-tight text-white">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* Local model callout */}
      <Reveal from="up">
        <div className="relative overflow-hidden rounded-3xl border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/[0.07] via-violet-500/[0.04] to-transparent p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.28),transparent_70%)] blur-3xl"
          />
          <div className="relative flex flex-wrap items-start gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/10">
              <ServerCog className="h-5 w-5 text-fuchsia-300" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-2xs uppercase tracking-[0.18em] text-fuchsia-300">Locally hosted model</p>
              <h4 className="mt-2 font-display text-[clamp(1.2rem,2.6vw,1.6rem)] font-bold tracking-tight text-white">
                DeepSeek 32B, running on the company server
              </h4>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                Answer validation runs against a model hosted on internal infrastructure rather than a third-party
                API — assessment content never leaves the company's own server. The model participates as a
                validation step inside the workflow.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Architecture */}
      <Block index="04" title="Interactive architecture" accent="cyan">
        <ArchitectureViewer architecture={project.architecture} accent="cyan" height="h-[560px]" />
      </Block>

      {/* Contribution */}
      <Block index="05" title="What I built" accent="cyan">
        <Contribution items={project.contribution} accent="cyan" />
      </Block>

      {/* Features */}
      <Block index="06" title="Key features" accent="cyan">
        <Features items={project.features} />
      </Block>

      {/* Stack */}
      <Block index="07" title="Technology stack" accent="cyan">
        <StackGrid stack={project.stack} />
      </Block>

      <Note>{project.note}</Note>
    </div>
  )
}
