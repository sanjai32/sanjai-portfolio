import { ArrowDown } from 'lucide-react'

const TONE_HEX = {
  cyan: '#22D3EE',
  blue: '#3B82F6',
  violet: '#8B5CF6',
  magenta: '#D946EF',
  slate: '#93A5C0',
}

/**
 * Pure-CSS stand-ins used whenever WebGL is unavailable or the visitor has
 * asked for reduced motion. They are not placeholders — each one is a
 * finished visual in its own right.
 */

export function OrbitFallback({ items = [], label = 'System', className = '' }) {
  return (
    <div className={`relative flex aspect-square w-full items-center justify-center ${className}`}>
      <div className="absolute inset-[8%] rounded-full border border-line/[0.08]" />
      <div className="absolute inset-[22%] rounded-full border border-cyan-400/15" />
      <div className="absolute inset-[36%] rounded-full border border-violet-400/15" />
      <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_70%)] blur-2xl" />

      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/30 bg-elev/80 backdrop-blur-xl">
        <span className="font-mono text-2xs uppercase tracking-[0.2em] text-acc-cyan">{label}</span>
      </div>

      {items.map((item, i) => {
        const angle = (i / items.length) * Math.PI * 2 - Math.PI / 2
        const radius = i % 2 === 0 ? 40 : 31
        return (
          <div
            key={item.name ?? item}
            className="absolute flex flex-col items-center gap-1"
            style={{
              left: `calc(50% + ${Math.cos(angle) * radius}%)`,
              top: `calc(50% + ${Math.sin(angle) * radius}%)`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <span
              className="h-3 w-3 rounded-[4px] ring-2"
              style={{
                background: TONE_HEX[['cyan', 'blue', 'violet', 'magenta'][i % 4]],
                boxShadow: `0 0 16px ${TONE_HEX[['cyan', 'blue', 'violet', 'magenta'][i % 4]]}`,
                '--tw-ring-color': 'rgba(255,255,255,0.12)',
              }}
            />
            <span className="whitespace-nowrap text-[11px] font-semibold text-body">
              {item.name ?? item}
            </span>
          </div>
        )
      })}
    </div>
  )
}

/**
 * Vertical flow diagram built from the same architecture data the 3D scene
 * uses — so the information is identical, only the presentation differs.
 */
export function FlowFallback({ architecture, onSelect, activeId, className = '' }) {
  // group nodes into rows by their authored y position, top to bottom
  const rows = []
  const sorted = [...architecture.nodes].sort((a, b) => b.pos[1] - a.pos[1])
  sorted.forEach((node) => {
    const row = rows.find((r) => Math.abs(r.y - node.pos[1]) < 0.6)
    if (row) row.nodes.push(node)
    else rows.push({ y: node.pos[1], nodes: [node] })
  })

  return (
    <div className={`flex flex-col items-center gap-0 py-6 ${className}`}>
      {rows.map((row, ri) => (
        <div key={ri} className="flex w-full flex-col items-center">
          <div className="flex w-full flex-wrap items-stretch justify-center gap-3">
            {row.nodes.map((node) => {
              const color = TONE_HEX[node.tone] ?? TONE_HEX.cyan
              const active = activeId === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelect?.(node.id)}
                  className={`group relative min-w-[142px] max-w-[210px] flex-1 rounded-xl border px-3.5 py-3 text-left transition-all duration-300 ${
                    active
                      ? 'border-line/30 bg-line/[0.08]'
                      : 'border-line/12 bg-line/[0.03] hover:border-line/25 hover:bg-line/[0.055]'
                  }`}
                  style={active ? { boxShadow: `0 0 0 1px ${color}55, 0 18px 40px -22px ${color}` } : undefined}
                >
                  <span
                    className="absolute left-0 top-3 h-[calc(100%-1.5rem)] w-[2px] rounded-full"
                    style={{ background: color, opacity: active ? 1 : 0.5 }}
                  />
                  <span className="block font-display text-[13px] font-bold leading-tight text-fg">
                    {node.label}
                  </span>
                  {node.sub && (
                    <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color }}>
                      {node.sub}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
          {ri < rows.length - 1 && (
            <ArrowDown className="my-1.5 h-4 w-4 shrink-0 text-dim/70" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  )
}

/** Layered-sheet stand-in for the PDF scene. */
export function StackFallback({ className = '' }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center ${className}`}>
      <div className="relative h-[260px] w-[200px]">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-lg border border-line/15 bg-gradient-to-br from-slate-900/90 to-ink-900/90"
            style={{
              transform: `translate(${i * 13}px, ${i * -11}px) rotate(${i * -1.6}deg)`,
              boxShadow: '0 24px 50px -30px rgba(0,0,0,1)',
              zIndex: 5 - i,
            }}
          >
            <div className="space-y-2 p-4">
              <div className="h-1.5 w-2/3 rounded-full bg-cyan-400/60" />
              {[0, 1, 2, 3, 4].map((j) => (
                <div key={j} className="h-1 rounded-full bg-slate-600/50" style={{ width: `${45 + ((i + j) % 5) * 11}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.16),transparent_65%)] blur-2xl" />
    </div>
  )
}

/**
 * Court-run stand-in: the four portals, the CAPTCHA gate and the case record —
 * the same three moving parts the 3D scene shows.
 */
export function CourtFallback({ className = '' }) {
  const courts = ['Calcutta', 'Madras', 'Karnataka', 'Bombay']
  const fields = ['Case No.', 'Filing No.', 'CNR']

  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center gap-4 p-5 ${className}`}>
      {/* the portals being cycled through */}
      <ul className="flex flex-wrap justify-center gap-2">
        {courts.map((court, i) => (
          <li
            key={court}
            className="rounded-lg border px-2.5 py-1.5 font-mono text-[10px] tracking-tight"
            style={{
              borderColor: i === 0 ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.1)',
              background: i === 0 ? 'rgba(59,130,246,0.08)' : 'transparent',
              color: i === 0 ? '#bfdbfe' : '#64748b',
            }}
          >
            {court}
          </li>
        ))}
      </ul>

      <div className="flex w-full max-w-md items-stretch gap-3">
        {/* CAPTCHA gate */}
        <div className="flex w-[104px] shrink-0 flex-col justify-center rounded-lg border border-fuchsia-400/40 bg-fuchsia-500/[0.05] p-2.5">
          <div className="flex items-end justify-center gap-1">
            {[0.55, 0.8, 0.45, 0.7, 0.6].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-sm bg-fuchsia-200/60"
                style={{ height: `${h * 22}px`, transform: `rotate(${i % 2 ? 8 : -8}deg)` }}
              />
            ))}
          </div>
          <p className="mt-2 text-center font-mono text-[7px] uppercase tracking-[0.14em] text-acc-magenta">
            captcha → ocr
          </p>
        </div>

        {/* the browser mid-run */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-blue-400/25 bg-elev/85">
          <div className="flex items-center gap-1.5 border-b border-line/10 bg-line/[0.035] px-2 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-green-500/60" />
            <span className="ml-1 h-1.5 flex-1 rounded-full bg-line/[0.08]" />
          </div>
          <div className="space-y-1.5 p-2.5">
            <div className="h-1.5 w-1/3 rounded-full bg-cyan-400/70" />
            {[82, 96, 64].map((w, i) => (
              <div key={i} className="h-[3px] rounded-full bg-slate-600/45" style={{ width: `${w}%` }} />
            ))}
            <div className="!mt-2.5 rounded border border-cyan-400/45 bg-cyan-400/[0.07] p-1.5">
              <div className="font-mono text-[7px] uppercase tracking-[0.14em] text-acc-cyan">case search</div>
            </div>
          </div>
        </div>
      </div>

      {/* the extracted record */}
      <div className="w-full max-w-md rounded-lg border border-cyan-400/30 bg-cyan-400/[0.03] p-3">
        <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-acc-cyan">case record</p>
        <dl className="mt-2 space-y-1.5">
          {fields.map((field, i) => (
            <div key={field} className="flex items-center gap-2.5">
              <dt className="w-[58px] shrink-0 font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
                {field}
              </dt>
              <dd className="h-[3px] flex-1 rounded-full bg-cyan-400/40" style={{ maxWidth: `${88 - i * 14}%` }} />
            </div>
          ))}
        </dl>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.12),transparent_65%)] blur-2xl" />
    </div>
  )
}

/** Layered-node stand-in for the neural network scene. */
export function NetworkFallback({ className = '' }) {
  const layers = [4, 6, 6, 4]
  return (
    <div className={`relative flex h-full w-full items-center justify-center gap-8 px-6 sm:gap-14 ${className}`}>
      {layers.map((count, li) => (
        <div key={li} className="flex flex-col items-center gap-3.5">
          {Array.from({ length: count }).map((_, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-full"
              style={{
                background: ['#22D3EE', '#3B82F6', '#8B5CF6', '#D946EF'][li % 4],
                boxShadow: `0 0 14px ${['#22D3EE', '#3B82F6', '#8B5CF6', '#D946EF'][li % 4]}90`,
                opacity: 0.55 + ((i + li) % 3) * 0.18,
              }}
            />
          ))}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.15),transparent_68%)] blur-2xl" />
    </div>
  )
}

/** Small skeleton shown while a 3D chunk is still downloading. */
export function SceneSkeleton({ label = 'Loading scene' }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="relative h-10 w-10">
          <span className="absolute inset-0 rounded-full border border-acc-cyan/25" />
          <span className="absolute inset-2 rounded-full border border-acc-cyan/50" />
        </div>
        <span className="font-mono text-2xs uppercase tracking-[0.2em] text-dim">{label}</span>
      </div>
    </div>
  )
}
