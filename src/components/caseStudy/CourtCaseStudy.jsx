import { Bot, Building2, ChevronRight, Fingerprint, Landmark, ScanLine, ShieldCheck, Workflow } from 'lucide-react'
import ArchitectureViewer from '../ArchitectureViewer'
import Stage from '../3d/Stage'
import { CourtScene } from '../3d/lazy'
import { CourtFallback } from '../3d/Fallbacks'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import { Block, Contribution, Features, Note, ProblemSolution, StackGrid } from './parts'
import { useRenderTier } from '../../hooks/useEnvironment'

const PILLARS = [
  {
    icon: Bot,
    title: 'Selenium + headless Chrome',
    text: 'Navigation, case search, form submission, result identification and extraction — driven through a real browser, per court.',
    tone: 'text-acc-cyan',
  },
  {
    icon: ScanLine,
    title: 'OCR for CAPTCHAs',
    text: 'PaddleOCR, EasyOCR and OpenCV process CAPTCHA images so a protected search can continue automatically.',
    tone: 'text-acc-magenta',
  },
  {
    icon: Workflow,
    title: 'Django + React',
    text: 'DRF APIs orchestrate every run and enforce permissions; React gives each role its own dashboard.',
    tone: 'text-acc-blue',
  },
]

/** Descending permission chain — the spine of the whole access model. */
function RoleHierarchy({ roles }) {
  return (
    <div className="rounded-2xl border border-line/10 bg-line/[0.025] p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-4 w-4 text-acc-blue" aria-hidden="true" />
        <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">Role hierarchy</span>
      </div>

      <RevealGroup className="mt-5 flex flex-wrap items-center gap-x-1.5 gap-y-2.5" stagger={0.06}>
        {roles.map((role, i) => (
          <RevealItem key={role} className="flex items-center gap-1.5">
            <span
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[13px] font-semibold"
              style={{
                // permission narrows as you move down the chain
                borderColor: `rgba(59,130,246,${0.4 - i * 0.06})`,
                background: `rgba(59,130,246,${0.1 - i * 0.017})`,
                color: '#dbeafe',
              }}
            >
              <span className="font-mono text-[9px] text-acc-blue/70">{String(i + 1).padStart(2, '0')}</span>
              {role}
            </span>
            {i < roles.length - 1 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-dim/70" aria-hidden="true" />}
          </RevealItem>
        ))}
      </RevealGroup>

      <p className="mt-4 text-xs leading-relaxed text-faint">
        Permissions narrow left to right. Every restriction is checked in the Django backend, so a user cannot reach a
        workspace or case outside their assignment even by calling the API directly.
      </p>
    </div>
  )
}

/** The courts covered, and the benches inside each. */
function Courts({ courts }) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-2" stagger={0.06}>
      {courts.map((court) => (
        <RevealItem key={court.name}>
          <div className="group h-full rounded-2xl border border-line/10 bg-line/[0.025] p-5 transition-colors duration-300 hover:border-blue-400/30 hover:bg-blue-400/[0.04]">
            <div className="flex items-start gap-3">
              <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-acc-blue" aria-hidden="true" />
              <h4 className="font-display text-sm font-bold tracking-tight text-fg">{court.name}</h4>
            </div>
            {court.benches.length > 0 ? (
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {court.benches.map((bench) => (
                  <li key={bench}>
                    <span className="chip">{bench}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3.5 text-xs text-dim">Single-portal integration.</p>
            )}
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}

export default function CourtCaseStudy({ project }) {
  const tier = useRenderTier()

  return (
    <div className="space-y-16">
      <Block index="01" title="Overview" accent="blue">
        <div className="grid gap-4 lg:grid-cols-2">
          {project.description.map((paragraph, i) => (
            <Reveal key={i} from="up" delay={i * 0.05}>
              <p className="text-sm leading-relaxed text-muted">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </Block>

      <Block index="02" title="Problem & solution" accent="blue">
        <ProblemSolution problem={project.problem} solution={project.solution} accent="blue" />
      </Block>

      {/* ── Multi-tenancy and access control ── */}
      <Block index="03" title="Multi-tenant access model" accent="blue">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <RoleHierarchy roles={project.roles} />

          <Reveal from="up">
            <div className="h-full rounded-2xl border border-line/10 bg-line/[0.025] p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <Building2 className="h-4 w-4 text-acc-violet" aria-hidden="true" />
                <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">Workspaces</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Each organisation manages its own workspace, users and cases. Workspace data stays separated, and cases
                are assigned to supervisors and clients within it.
              </p>
            </div>
          </Reveal>
        </div>
      </Block>

      {/* ── Automation run visual ── */}
      <Block index="04" title="The automated run" accent="blue">
        <div className="overflow-hidden rounded-3xl border border-line/10 bg-elev/40">
          <div className="relative h-[400px] sm:h-[460px]">
            <Stage
              priority
              lazyRootMargin="60px"
              dpr={[1, 1.5]}
              className="absolute inset-0"
              camera={{ position: [0, 0.4, 12], fov: 45 }}
              fallback={<CourtFallback />}
            >
              <CourtScene tier={tier} />
            </Stage>

            <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-dim/70">
              abstract representation — no court website content is reproduced
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text, tone }) => (
            <Reveal key={title} from="up">
              <div className="h-full rounded-2xl border border-line/10 bg-line/[0.025] p-5">
                <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" />
                <h4 className="mt-3.5 font-display text-[13px] font-bold text-fg">{title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-faint">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* ── Courts ── */}
      <Block index="05" title="Courts covered" accent="blue">
        <p className="-mt-2 mb-5 max-w-2xl text-sm leading-relaxed text-faint">
          Each court is a separate integration rather than one generic scraper — the portals differ in page structure,
          search workflow, case identifiers, result formats and navigation.
        </p>
        <Courts courts={project.courts} />

        <Reveal from="up">
          <div className="mt-4 rounded-2xl border border-line/10 bg-line/[0.025] p-5">
            <div className="flex items-center gap-2.5">
              <Fingerprint className="h-4 w-4 text-acc-cyan" aria-hidden="true" />
              <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                Case identification
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Cases can be registered by whichever identifier the target portal actually searches on:
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.identifiers.map((id) => (
                <li key={id}>
                  <span className="inline-flex rounded-lg border border-cyan-400/30 bg-cyan-400/[0.07] px-2.5 py-1 text-[12px] font-medium text-acc-cyan">
                    {id}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Block>

      <Block index="06" title="Interactive architecture" accent="blue">
        <ArchitectureViewer architecture={project.architecture} accent="blue" height="h-[600px]" />
      </Block>

      <Block index="07" title="What I built" accent="blue">
        <Contribution items={project.contribution} accent="blue" />
      </Block>

      <Block index="08" title="Key features" accent="blue">
        <Features items={project.features} />
      </Block>

      <Block index="09" title="Technology stack" accent="blue">
        <StackGrid stack={project.stack} />
      </Block>

      <Note>{project.note}</Note>
    </div>
  )
}
