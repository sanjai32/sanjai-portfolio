import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react'
import Stage from './3d/Stage'
import { HeroScene } from './3d/lazy'
import { OrbitFallback } from './3d/Fallbacks'
import { heroTech } from '../data/technologies'
import { site } from '../data/site'
import { tenure } from '../data/tenure'
import { useIsTouch, useRenderTier } from '../hooks/useEnvironment'

const ease = [0.22, 1, 0.36, 1]

const rise = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.85, ease } },
}

export default function Hero() {
  const tier = useRenderTier()
  const touch = useIsTouch()

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28"
    >
      {/* section-local bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[8%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.13),transparent_62%)] blur-[80px]"
      />

      <div className="shell relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-8 xl:gap-14">
          {/* ── Copy ── */}
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09 } } }}>
            <motion.div variants={rise}>
              <span className="eyebrow">
                <span className="relative flex h-1.5 w-1.5 items-center justify-center">
                  <span className="absolute h-3 w-3 rounded-full bg-acc-cyan/20" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-acc-cyan shadow-[0_0_8px_currentColor]" />
                </span>
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={rise}
              className="mt-6 text-[clamp(2.6rem,7vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em]"
            >
              <span className="block text-gradient-muted">{site.name}</span>
            </motion.h1>

            <motion.div variants={rise} className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-display text-lg font-bold tracking-tight text-gradient sm:text-xl">
                {site.role}
              </span>
              <span className="hidden h-4 w-px bg-line/20 sm:block" />
              <span className="font-mono text-2xs uppercase tracking-[0.16em] text-faint">
                Full-Stack · Python · Django · AI/ML
              </span>
            </motion.div>

            <motion.p
              variants={rise}
              className="mt-7 max-w-xl text-[clamp(1.05rem,2.1vw,1.35rem)] font-medium leading-snug text-fg/90"
            >
              Building real-world software, automation, and{' '}
              <span className="text-gradient">AI-powered applications</span>.
            </motion.p>

            <motion.p variants={rise} className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Full-stack developer with {tenure.short} of professional experience building
              production-oriented applications using Python, Django, React, FastAPI, Flutter, Selenium, OCR and AI
              technologies.
            </motion.p>

            {/* Actions */}
            <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" onClick={scrollTo('projects')} className="btn-primary group">
                View My Work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#contact" onClick={scrollTo('contact')} className="btn-ghost">
                Contact Me
              </a>
              <a href={site.links.resume} download className="btn-link ml-1">
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </motion.div>

            {/* Tech badges */}
            <motion.ul variants={rise} className="mt-10 flex flex-wrap gap-2" aria-label="Core technologies">
              {heroTech.map((tech, i) => (
                <motion.li
                  key={tech.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 + i * 0.05, duration: 0.45, ease }}
                >
                  <span className="chip" title={tech.use}>
                    {tech.name}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* ── 3D system ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.25 }}
            className="relative order-first lg:order-none"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[380px] sm:max-w-[460px] lg:max-w-none">
              <Stage
                className="absolute inset-0"
                camera={{ position: [0, 0.5, 12], fov: 42 }}
                fallback={<OrbitFallback items={heroTech} label="core" />}
              >
                <HeroScene tier={tier} />
              </Stage>

              {/* framing corners */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {[
                  'left-0 top-0 border-l border-t',
                  'right-0 top-0 border-r border-t',
                  'left-0 bottom-0 border-l border-b',
                  'right-0 bottom-0 border-r border-b',
                ].map((cls) => (
                  <span key={cls} className={`absolute h-7 w-7 rounded-[3px] border-line/15 ${cls}`} />
                ))}
              </div>

              {tier !== 'none' && (
                <div className="pointer-events-none absolute inset-x-0 bottom-1 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line/10 bg-canvas/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-faint backdrop-blur">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    {touch ? 'tap a node' : 'hover a node'}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        onClick={scrollTo('about')}
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute inset-x-0 bottom-6 z-10 mx-auto hidden w-fit flex-col items-center gap-2 text-dim transition-colors hover:text-acc-cyan lg:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em]">scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-float-y" />
      </motion.a>
    </section>
  )
}
