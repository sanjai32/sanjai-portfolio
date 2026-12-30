import { Cpu, GraduationCap, ScanEye, ScanFace, Sparkles } from 'lucide-react'
import Stage from './3d/Stage'
import { NeuralNetwork } from './3d/lazy'
import { NetworkFallback } from './3d/Fallbacks'
import SectionHeading from './ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { learning } from '../data/experience'
import { useRenderTier } from '../hooks/useEnvironment'

/** Applied AI already shipped, kept clearly separate from what's being learned. */
const APPLIED = [
  {
    icon: ScanFace,
    title: 'Face recognition & ML insights',
    text: 'InsightFace verifies every asset handover, while scikit-learn models flag unusual activity and score maintenance risk.',
  },
  {
    icon: Cpu,
    title: 'Local LLM integration',
    text: 'A DeepSeek 32B model hosted on a self-managed server, wired into the assessment platform as an answer-validation step.',
  },
  {
    icon: ScanEye,
    title: 'Monitoring model',
    text: 'A trained model participating in the proctored assessment workflow.',
  },
  {
    icon: Sparkles,
    title: 'OCR & computer vision',
    text: 'PaddleOCR, EasyOCR, Tesseract and OpenCV across document pipelines and automated extraction runs.',
  },
]

export default function AISection() {
  const tier = useRenderTier()

  return (
    <section id="ai" aria-labelledby="ai-heading" className="section-pad relative overflow-hidden">
      <SectionGlow tone="magenta" className="left-1/2 top-[8%] h-[60vh] w-[70vh] -translate-x-1/2" />

      <div className="shell relative">
        <SectionHeading
          index="07"
          eyebrow="AI / Machine Learning"
          title="Exploring"
          accentWord="intelligent systems."
          lede="My professional work has introduced me to practical AI integration — AI-based answer validation, monitoring models, OCR and computer vision workflows. I'm currently expanding that foundation by learning Machine Learning and Deep Learning."
          accent="magenta"
          align="center"
        />

        {/* ── Neural visualisation ── */}
        <Reveal from="up" delay={0.1}>
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-line/10 bg-elev/40">
            <div className="relative h-[340px] sm:h-[420px]">
              <Stage
                className="absolute inset-0"
                camera={{ position: [0, 0, 13], fov: 45 }}
                fallback={<NetworkFallback />}
              >
                <NeuralNetwork tier={tier} />
              </Stage>
              <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-dim/70">
                illustrative — not a depiction of any specific trained model
              </p>
            </div>
          </div>
        </Reveal>

        {/* ── Applied in production ── */}
        <div className="mt-16">
          <Reveal from="up">
            <div className="flex items-center gap-3">
              <span className="font-mono text-2xs tracking-[0.2em] text-dim/70">07.1</span>
              <h3 className="font-mono text-2xs uppercase tracking-[0.2em] text-acc-magenta">
                Already applied in my work
              </h3>
              <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
            </div>
          </Reveal>

          <RevealGroup className="mt-7 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {APPLIED.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title}>
                <TiltCard className="group h-full rounded-3xl glass hairline p-6" intensity={8} lift={12}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/10">
                    <Icon className="h-4.5 w-4.5 text-acc-magenta" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 font-display text-base font-bold tracking-tight text-fg">{title}</h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{text}</p>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* ── Currently exploring ── */}
        <div className="mt-16">
          <Reveal from="up">
            <div className="flex items-center gap-3">
              <span className="font-mono text-2xs tracking-[0.2em] text-dim/70">07.2</span>
              <h3 className="font-mono text-2xs uppercase tracking-[0.2em] text-acc-violet">Currently exploring</h3>
              <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
            </div>
          </Reveal>

          <Reveal from="up" delay={0.05}>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
              <GraduationCap className="mr-2 inline h-4 w-4 text-acc-violet" aria-hidden="true" />
              I'm actively expanding from full-stack development into AI/ML engineering — building on the integration
              work already in my projects rather than starting from scratch.
            </p>
          </Reveal>

          <RevealGroup className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {learning.map((item) => (
              <RevealItem key={item.name}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line/10 bg-line/[0.025] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-400/[0.04]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_#8b5cf6]" />
                    <h4 className="font-display text-sm font-bold tracking-tight text-fg">{item.name}</h4>
                  </div>
                  <p className="relative mt-2.5 text-xs leading-relaxed text-faint">{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal from="up" delay={0.1}>
            <p className="mt-6 text-2xs leading-relaxed text-dim">
              Listed as active learning, not professional expertise — the applied AI work above is what has shipped.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
