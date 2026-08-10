import Reveal from './Reveal'

const ACCENTS = {
  cyan: 'from-cyan-400/70',
  blue: 'from-blue-500/70',
  violet: 'from-violet-500/70',
  magenta: 'from-fuchsia-500/70',
}

/**
 * The shared section header: numbered eyebrow, gradient title, lede.
 * Keeps every section visually anchored to the same rhythm.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  lede,
  align = 'left',
  accent = 'cyan',
  className = '',
}) {
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <Reveal from={centered ? 'up' : 'right'}>
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          {index && <span className="font-mono text-2xs tracking-[0.3em] text-slate-600">{index}</span>}
          <span className="eyebrow">
            <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${ACCENTS[accent]} to-transparent`} />
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <Reveal from="up" delay={0.06}>
        <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05] tracking-tight">
          <span className="text-gradient-muted">{title}</span>{' '}
          {accentWord && <span className="text-gradient">{accentWord}</span>}
        </h2>
      </Reveal>

      {lede && (
        <Reveal from="up" delay={0.12}>
          <p className={`mt-5 text-base leading-relaxed text-slate-400 sm:text-lg ${centered ? 'mx-auto' : ''}`}>
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  )
}
