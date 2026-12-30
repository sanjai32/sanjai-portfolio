/**
 * Compact CSS/SVG artwork for each project card.
 *
 * Deliberately not WebGL: the cards sit above the fold of the projects section
 * and three canvases here would cost far more than they add. The full 3D lives
 * inside each case study.
 */

function Frame({ children, tint }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-line/10 bg-canvas/60">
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
        {/* Static dashes on purpose. Animating stroke-dashoffset repaints the
            entire SVG every frame, and these cards sit on blurred surfaces —
            it measured a ~9x frame-rate cost for motion nobody notices. */}
        <g stroke="url(#a-line)" strokeWidth="1.2" fill="none" strokeDasharray="4 4">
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
            />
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

/** 03 — fanned document stack that spreads on card hover. */
export function PdfArt() {
  return (
    <Frame tint="rgba(139,92,246,0.16)">
      <div className="flex h-full items-center justify-center">
        <div className="relative h-[150px] w-[118px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-lg border border-line/15 bg-gradient-to-br from-slate-900 to-ink-900 transition-transform duration-700 ease-smooth"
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
            <div className="absolute inset-x-0 top-1/3 h-8 bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent" />
          </div>
        </div>
      </div>

      {/* engine chips */}
      <ul className="absolute inset-x-0 bottom-3 flex flex-wrap justify-center gap-1.5 px-3">
        {['PyMuPDF', 'pypdf', 'pikepdf', 'OCRmyPDF'].map((n) => (
          <li
            key={n}
            className="rounded border border-line/10 bg-canvas/70 px-1.5 py-0.5 font-mono text-[8px] tracking-tight text-faint"
          >
            {n}
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/** 02 — a court portal being searched, and the record that comes back. */
export function CourtArt() {
  return (
    <Frame tint="rgba(59,130,246,0.16)">
      <div className="flex h-full flex-col items-center justify-center gap-2.5 p-4">
        {/* the portals cycled through, first one active */}
        <ul className="flex flex-wrap justify-center gap-1.5">
          {['Calcutta', 'Madras', 'Karnataka', 'Bombay'].map((court, i) => (
            <li
              key={court}
              className="rounded border px-1.5 py-0.5 font-mono text-[7.5px] tracking-tight"
              style={{
                borderColor: i === 0 ? 'rgba(59,130,246,0.55)' : 'rgba(255,255,255,0.1)',
                background: i === 0 ? 'rgba(59,130,246,0.1)' : 'transparent',
                color: i === 0 ? '#bfdbfe' : '#64748b',
              }}
            >
              {court}
            </li>
          ))}
        </ul>

        <div className="flex w-full max-w-[262px] items-stretch gap-2">
          {/* CAPTCHA gate */}
          <div className="flex w-[62px] shrink-0 flex-col items-center justify-center rounded-md border border-fuchsia-400/40 bg-fuchsia-500/[0.06] p-1.5">
            <div className="flex items-end gap-[3px]">
              {[0.6, 0.85, 0.5, 0.75].map((h, i) => (
                <span
                  key={i}
                  className="w-1 rounded-sm bg-fuchsia-200/60"
                  style={{ height: `${h * 16}px`, transform: `rotate(${i % 2 ? 9 : -9}deg)` }}
                />
              ))}
            </div>
            <span className="mt-1.5 font-mono text-[6px] uppercase tracking-[0.12em] text-acc-magenta">ocr</span>
          </div>

          {/* the portal page mid-run */}
          <div className="min-w-0 flex-1 overflow-hidden rounded-md border border-blue-400/25 bg-canvas/85">
            <div className="flex items-center gap-1 border-b border-line/10 bg-line/[0.035] px-1.5 py-1">
              <span className="h-1 w-1 rounded-full bg-red-500/60" />
              <span className="h-1 w-1 rounded-full bg-amber-500/60" />
              <span className="h-1 w-1 rounded-full bg-green-500/60" />
              <span className="ml-1 h-1 flex-1 rounded-full bg-line/[0.08]" />
            </div>
            <div className="space-y-1 p-2">
              {/* three pillars — a courthouse read without any real emblem */}
              <div className="mb-1.5 flex items-end justify-center gap-[3px] opacity-50">
                <span className="h-[1.5px] w-6 self-center bg-blue-300/70" />
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2.5 w-[3px] bg-blue-300/60" />
                ))}
                <span className="h-[1.5px] w-6 self-center bg-blue-300/70" />
              </div>
              {[80, 96, 62].map((w, i) => (
                <div key={i} className="h-[2.5px] rounded-full bg-slate-600/45" style={{ width: `${w}%` }} />
              ))}
              <div className="!mt-2 rounded border border-cyan-400/45 bg-cyan-400/[0.07] px-1.5 py-1">
                <div className="font-mono text-[6px] uppercase tracking-[0.14em] text-acc-cyan">case search</div>
              </div>
            </div>
          </div>
        </div>

        {/* the record that comes back */}
        <div className="w-full max-w-[262px] rounded-md border border-cyan-400/30 bg-cyan-400/[0.03] px-2.5 py-2">
          <div className="font-mono text-[6px] uppercase tracking-[0.14em] text-acc-cyan">case record</div>
          <dl className="mt-1.5 space-y-1">
            {['Case No.', 'Filing No.', 'CNR'].map((field, i) => (
              <div key={field} className="flex items-center gap-2">
                <dt className="w-[38px] shrink-0 font-mono text-[6px] uppercase tracking-[0.08em] text-faint">
                  {field}
                </dt>
                <dd className="h-[2.5px] flex-1 rounded-full bg-cyan-400/45" style={{ maxWidth: `${88 - i * 15}%` }} />
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* automation cursor */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[64%] top-[52%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] motion-safe:animate-float-y"
      />
    </Frame>
  )
}

/** Face scan on the left, the assets it unlocks on the right. */
export function AssetArt() {
  const assets = [
    ['Laptop', 'Issued', '#F0ABFC'],
    ['Security key', 'Available', '#6EE7B7'],
    ['Headset', 'Issued', '#F0ABFC'],
    ['Access key', 'Maintenance', '#FCD34D'],
  ]
  return (
    <Frame tint="rgba(217,70,239,0.15)">
      <svg viewBox="0 0 320 190" className="h-full w-full" role="img" aria-label="A face scan confirming an asset handover">
        {/* scan frame */}
        <g fill="none" stroke="#D946EF" strokeWidth="2" strokeLinecap="round">
          <path d="M34 62V46h16 M106 46h16v16 M122 118v16h-16 M50 134H34v-16" />
        </g>
        <g fill="none" stroke="#e2e8f0" strokeOpacity="0.75" strokeWidth="1.5">
          <ellipse cx="78" cy="83" rx="17" ry="21" />
          <path d="M48 126c4-14 16-18 30-18s26 4 30 18" />
        </g>
        <path d="M40 88h76" stroke="#22D3EE" strokeWidth="1.5" />
        <text x="78" y="153" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontFamily="ui-monospace, monospace">
          Face verified
        </text>

        <path d="M130 90h22" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />

        {assets.map(([name, status, color], i) => (
          <g key={name} transform={`translate(160 ${35 + i * 31})`}>
            <rect width="134" height="25" rx="6" fill="#0b0b0f" stroke="#ffffff" strokeOpacity="0.12" />
            <circle cx="12" cy="12.5" r="3" fill={color} />
            <text x="22" y="15.5" fill="#e2e8f0" fontSize="8" fontFamily="ui-monospace, monospace">
              {name}
            </text>
            <text x="126" y="15.5" textAnchor="end" fill={color} fontSize="7" fontFamily="ui-monospace, monospace">
              {status}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

export const PROJECT_ART = {
  asset: AssetArt,
  assessment: AssessmentArt,
  court: CourtArt,
  pdf: PdfArt,
}
