/**
 * Compact CSS/SVG artwork for each project card.
 *
 * Deliberately not WebGL: the cards sit above the fold of the projects section
 * and three canvases here would cost far more than they add. The full 3D lives
 * inside each case study.
 */

function Frame({ children, tint }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/8 bg-ink-950/60">
      <div className="grid-bg absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-700"
        style={{ background: `radial-gradient(75% 60% at 50% 30%, ${tint}, transparent 70%)` }}
      />
      <div className="relative h-full w-full">{children}</div>
    </div>
  )
}

/** 01 — branching assessment flow, with the AI validation node lit. */
export function AssessmentArt() {
  return (
    <Frame tint="rgba(34,211,238,0.16)">
      <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label="Assessment platform flow diagram">
        <defs>
          <linearGradient id="a-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
          </linearGradient>
          <filter id="a-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* edges */}
        <g
          stroke="url(#a-line)"
          strokeWidth="1.2"
          fill="none"
          strokeDasharray="4 4"
          className="motion-safe:animate-dash-flow"
        >
          <path d="M160 30 L160 62" />
          <path d="M160 62 L92 96" />
          <path d="M160 62 L228 96" />
          <path d="M92 96 L160 132" />
          <path d="M228 96 L228 118 M228 118 L160 132" />
          <path d="M160 132 L160 164" />
        </g>

        {/* nodes */}
        {[
          { x: 160, y: 30, label: 'HR', tone: '#93A5C0' },
          { x: 160, y: 62, label: 'Assessment', tone: '#3B82F6' },
          { x: 92, y: 96, label: 'Unproctored', tone: '#93A5C0' },
          { x: 228, y: 96, label: 'Proctored', tone: '#8B5CF6' },
          { x: 228, y: 118, label: 'Monitor', tone: '#8B5CF6', small: true },
          { x: 160, y: 132, label: 'DeepSeek 32B', tone: '#D946EF', pulse: true },
          { x: 160, y: 164, label: 'Result', tone: '#22D3EE' },
        ].map((n) => (
          <g key={n.label}>
            <circle
              cx={n.x}
              cy={n.y}
              r={n.small ? 3 : 4.5}
              fill={n.tone}
              filter={n.pulse ? 'url(#a-glow)' : undefined}
              opacity={n.pulse ? 1 : 0.9}
            >
              {n.pulse && (
                <animate attributeName="r" values="4.5;6.5;4.5" dur="2.4s" repeatCount="indefinite" />
              )}
            </circle>
            <text
              x={n.x + (n.x < 130 ? -9 : n.x > 190 ? 9 : 0)}
              y={n.y - 9}
              textAnchor={n.x < 130 ? 'end' : n.x > 190 ? 'start' : 'middle'}
              fill="#cbd5e1"
              fontSize="7.5"
              fontFamily="ui-monospace, monospace"
              letterSpacing="0.4"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

/** 02 — fanned document stack that spreads on card hover. */
export function PdfArt() {
  return (
    <Frame tint="rgba(139,92,246,0.16)">
      <div className="flex h-full items-center justify-center">
        <div className="relative h-[150px] w-[118px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-lg border border-white/12 bg-gradient-to-br from-slate-900 to-ink-900 transition-transform duration-700 ease-smooth"
              style={{
                zIndex: 5 - i,
                transform: `translate(${i * 7}px, ${i * -6}px) rotate(${i * -1.5}deg)`,
                boxShadow: '0 18px 40px -26px rgba(0,0,0,1)',
                '--spread-x': `${i * 17}px`,
                '--spread-y': `${i * -14}px`,
                '--spread-r': `${i * -3.4}deg`,
              }}
              data-sheet
            >
              <div className="space-y-1.5 p-3">
                <div
                  className="h-1 rounded-full"
                  style={{ width: '60%', background: ['#22D3EE', '#3B82F6', '#8B5CF6'][i % 3], opacity: 0.8 }}
                />
                {[0, 1, 2, 3].map((j) => (
                  <div
                    key={j}
                    className="h-[3px] rounded-full bg-slate-600/45"
                    style={{ width: `${50 + ((i + j) % 4) * 12}%` }}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* scan line */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
            <div className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent motion-safe:animate-float-y" />
          </div>
        </div>
      </div>

      {/* engine chips */}
      <ul className="absolute inset-x-0 bottom-3 flex flex-wrap justify-center gap-1.5 px-3">
        {['PyMuPDF', 'pypdf', 'pikepdf', 'OCRmyPDF'].map((n) => (
          <li
            key={n}
            className="rounded border border-white/8 bg-ink-950/70 px-1.5 py-0.5 font-mono text-[8px] tracking-tight text-slate-500"
          >
            {n}
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/** 03 — abstract browser window mid-automation-run. */
export function ScrapingArt() {
  return (
    <Frame tint="rgba(59,130,246,0.16)">
      <div className="flex h-full items-center justify-center p-6">
        <div className="w-full max-w-[248px] overflow-hidden rounded-lg border border-blue-400/25 bg-ink-950/85 shadow-[0_24px_50px_-30px_rgba(59,130,246,0.9)]">
          <div className="flex items-center gap-1.5 border-b border-white/8 bg-white/[0.03] px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-green-500/60" />
            <span className="ml-1.5 h-1.5 flex-1 rounded-full bg-white/[0.07]" />
          </div>
          <div className="space-y-1.5 p-3">
            <div className="h-1.5 w-1/3 rounded-full bg-cyan-400/70" />
            {[78, 94, 62].map((w, i) => (
              <div key={i} className="h-[3px] rounded-full bg-slate-600/45" style={{ width: `${w}%` }} />
            ))}
            <div className="!mt-3 rounded border border-cyan-400/45 bg-cyan-400/[0.07] p-2">
              <div className="font-mono text-[7px] uppercase tracking-[0.16em] text-cyan-300">extracted</div>
              <div className="mt-1 h-1 w-3/5 rounded-full bg-cyan-400/45" />
            </div>
          </div>
        </div>
      </div>

      {/* automation cursor */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[62%] top-[58%] h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] motion-safe:animate-float-y"
      />

      <ul className="absolute inset-x-0 bottom-3 flex flex-wrap justify-center gap-1.5 px-3">
        {['Selenium', 'PaddleOCR', 'EasyOCR'].map((n) => (
          <li
            key={n}
            className="rounded border border-white/8 bg-ink-950/70 px-1.5 py-0.5 font-mono text-[8px] tracking-tight text-slate-500"
          >
            {n}
          </li>
        ))}
      </ul>
    </Frame>
  )
}

export const PROJECT_ART = {
  assessment: AssessmentArt,
  pdf: PdfArt,
  scraping: ScrapingArt,
}
