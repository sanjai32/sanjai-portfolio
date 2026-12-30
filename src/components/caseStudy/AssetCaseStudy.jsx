import ArchitectureViewer from '../ArchitectureViewer'
import Reveal from '../ui/Reveal'
import { Block, Contribution, Features, Note, Pipeline, ProblemSolution, StackGrid } from './parts'

export default function AssetCaseStudy({ project }) {
  return (
    <div className="space-y-16">
      <Block index="01" title="Overview" accent="magenta">
        <div className="grid gap-4 lg:grid-cols-3">
          {project.description.map((paragraph, i) => (
            <Reveal key={i} from="up" delay={i * 0.06}>
              <p className="text-sm leading-relaxed text-muted">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {project.metrics.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end rounded-2xl border border-line/10 bg-line/[0.025] p-5">
              <dt className="mt-2 text-xs leading-relaxed text-muted">{label}</dt>
              <dd className="font-display text-2xl font-extrabold tracking-tight text-acc-magenta">{value}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block index="02" title="Problem & solution" accent="magenta">
        <ProblemSolution problem={project.problem} solution={project.solution} accent="magenta" />
      </Block>

      <Block index="03" title="How a handover works" accent="magenta">
        <Pipeline steps={project.pipeline} accent="violet" />
      </Block>

      <Block index="04" title="What I built" accent="magenta">
        <Contribution items={project.contribution} accent="magenta" />
      </Block>

      <Block index="05" title="Interactive architecture" accent="magenta">
        <ArchitectureViewer architecture={project.architecture} accent="magenta" height="h-[600px]" />
      </Block>

      <Block index="06" title="Technical highlights" accent="magenta">
        <Features items={project.engineering} />
      </Block>

      <Block index="07" title="Key features" accent="magenta">
        <Features items={project.features} />
      </Block>

      <Block index="08" title="Technology stack" accent="magenta">
        <StackGrid stack={project.stack} />
      </Block>

      <Note>{project.note}</Note>
    </div>
  )
}
