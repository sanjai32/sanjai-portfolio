import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import Stage from './3d/Stage'
import { AboutObject } from './3d/lazy'
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal'
import TiltCard from './ui/TiltCard'
import { SectionGlow } from './ui/Ambient'
import { site } from '../data/site'
import { useRenderTier } from '../hooks/useEnvironment'

const CHANNELS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    hint: 'Professional profile',
    icon: Linkedin,
    href: site.links.linkedin,
    tone: 'hover:border-blue-400/40 hover:bg-blue-400/[0.06]',
    dot: '#3B82F6',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    hint: 'Code and projects',
    icon: Github,
    href: site.links.github,
    tone: 'hover:border-violet-400/40 hover:bg-violet-400/[0.06]',
    dot: '#8B5CF6',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    hint: 'Direct message',
    icon: Mail,
    href: site.links.email,
    tone: 'hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]',
    dot: '#22D3EE',
    external: false,
  },
  {
    id: 'resume',
    label: 'Resume',
    hint: 'Download PDF',
    icon: Download,
    href: site.links.resume,
    tone: 'hover:border-fuchsia-400/40 hover:bg-fuchsia-400/[0.06]',
    dot: '#D946EF',
    external: false,
    download: true,
  },
]

export default function Contact() {
  const tier = useRenderTier()

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden py-28 sm:py-32 lg:py-40">
      <SectionGlow tone="cyan" className="left-1/2 top-1/2 h-[70vh] w-[85vh] -translate-x-1/2 -translate-y-1/2" />

      {/* 3D object behind the content, held back far enough that it never
          competes with the headline or the cards for contrast */}
      {tier !== 'none' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.34]">
          <Stage className="h-full w-full" camera={{ position: [0, 0, 13], fov: 45 }} fallback={null}>
            <AboutObject tier={tier} />
          </Stage>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_50%,rgba(5,5,5,0.75),transparent_70%)]"
      />

      <div className="shell relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal from="up">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              Contact
            </span>
          </Reveal>

          <Reveal from="up" delay={0.06}>
            <h2
              id="contact-heading"
              className="mt-6 text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.03em]"
            >
              <span className="text-gradient-muted">Let's build</span>{' '}
              <span className="text-gradient">something useful.</span>
            </h2>
          </Reveal>

          <Reveal from="up" delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
              I'm interested in building reliable software, automation systems, document-processing tools and
              practical AI-powered applications.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 lg:grid-cols-4" stagger={0.07}>
          {CHANNELS.map(({ id, label, hint, icon: Icon, href, tone, dot, external, download }) => (
            <RevealItem key={id}>
              <TiltCard className="group h-full" intensity={12} lift={16}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(download ? { download: true } : {})}
                  className={`relative flex h-full flex-col items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-6 text-center backdrop-blur-md transition-all duration-400 ${tone}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle, ${dot}44, transparent 70%)` }}
                  />
                  <Icon
                    className="relative h-5 w-5 text-slate-300 transition-colors duration-300 group-hover:text-white"
                    aria-hidden="true"
                  />
                  <span className="relative">
                    <span className="block font-display text-sm font-bold text-white">{label}</span>
                    <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-slate-600">
                      {hint}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="absolute right-3 top-3 h-3.5 w-3.5 text-slate-700 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-400"
                    aria-hidden="true"
                  />
                </a>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
