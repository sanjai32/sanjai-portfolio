import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Move3d, RotateCcw } from 'lucide-react'
import Stage from './3d/Stage'
import { ArchitectureScene } from './3d/lazy'
import { FlowFallback } from './3d/Fallbacks'
import { useRenderTier } from '../hooks/useEnvironment'

const TONE_HEX = {
  cyan: '#22D3EE',
  blue: '#3B82F6',
  violet: '#8B5CF6',
  magenta: '#D946EF',
  slate: '#93A5C0',
}

/**
 * Interactive architecture diagram.
 *
 * The same node/edge data drives both the WebGL scene and the CSS flow
 * fallback, and the step list on the right — so whichever one a visitor gets,
 * the architecture reads identically.
 */
export default function ArchitectureViewer({ architecture, accent = 'cyan', height = 'h-[520px]', children }) {
  const tier = useRenderTier()
  const [focusId, setFocusId] = useState(null)
  const [hoverId, setHoverId] = useState(null)

  const nodes = architecture.nodes
  const activeId = hoverId ?? focusId
  const activeNode = useMemo(() => nodes.find((n) => n.id === activeId), [nodes, activeId])
  const focusIndex = focusId ? nodes.findIndex((n) => n.id === focusId) : -1

  const step = (delta) => {
    const next = focusIndex === -1 ? (delta > 0 ? 0 : nodes.length - 1) : focusIndex + delta
    if (next < 0 || next >= nodes.length) {
      setFocusId(null)
      return
    }
    setFocusId(nodes[next].id)
  }

  const accentHex = TONE_HEX[accent] ?? TONE_HEX.cyan

  return (
    <div className="overflow-hidden rounded-3xl border border-white/8 bg-ink-900/40">
      {/* toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-white/[0.02] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accentHex, boxShadow: `0 0 10px ${accentHex}` }} />
          <span className="font-mono text-2xs uppercase tracking-[0.18em] text-slate-400">System architecture</span>
        </div>

        <div className="flex items-center gap-1.5">
          {tier !== 'none' && (
            <span className="mr-2 hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600 sm:inline-flex">
              <Move3d className="h-3 w-3" aria-hidden="true" />
              hover a node · step through the stages
            </span>
          )}
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous stage"
            className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next stage"
            className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setFocusId(null)}
            aria-label="Reset view"
            className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_268px]">
        {/* ── viewport ── */}
        {/* The fixed height frames the 3D scene; the flow diagram is a document
            and sizes to its own content instead of being cropped by it. */}
        <div className={`relative ${tier === 'none' ? '' : `${height} min-h-[380px]`}`}>
          {tier === 'none' ? (
            <div className="px-4 py-2">
              <FlowFallback
                architecture={architecture}
                activeId={focusId}
                onSelect={(id) => setFocusId(id === focusId ? null : id)}
              />
            </div>
          ) : (
            <>
              {/* These live inside the case-study overlay, so they keep
                  running while everything behind the overlay is parked.
                  DPR is clamped: the viewport is large and the scene is all
                  additive sprites and fog, which is fill-rate bound. */}
              <Stage
                priority
                lazyRootMargin="60px"
                dpr={[1, 1.5]}
                className="absolute inset-0"
                camera={{ position: [0, 0, 16], fov: 42 }}
                fallback={<div className="h-full w-full" />}
              >
                <ArchitectureScene
                  architecture={architecture}
                  focusId={focusId}
                  hoverId={hoverId}
                  onHover={setHoverId}
                  onLeave={() => setHoverId(null)}
                  tier={tier}
                >
                  {children}
                </ArchitectureScene>
              </Stage>

              {/* detail read-out */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3">
                <AnimatePresence mode="wait">
                  {activeNode && (
                    <motion.div
                      key={activeNode.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-ink-950/90 p-4 backdrop-blur-xl"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: TONE_HEX[activeNode.tone] ?? accentHex }}
                        />
                        <span className="font-display text-[13px] font-bold text-white">{activeNode.label}</span>
                        {activeNode.sub && (
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                            {activeNode.sub}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{activeNode.detail}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </>
          )}
        </div>

        {/* ── stage list ── */}
        <div className="border-t border-white/8 lg:border-l lg:border-t-0">
          <div
            className={`overflow-y-auto p-2 ${
              tier === 'none' ? 'max-h-[340px] lg:max-h-none' : 'max-h-[300px] lg:h-full lg:max-h-none'
            }`}
          >
            <ol className="space-y-0.5">
              {nodes.map((node, i) => {
                const isActive = activeId === node.id
                const hex = TONE_HEX[node.tone] ?? accentHex
                return (
                  <li key={node.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoverId(node.id)}
                      onMouseLeave={() => setHoverId(null)}
                      onFocus={() => setHoverId(node.id)}
                      onBlur={() => setHoverId(null)}
                      onClick={() => setFocusId(focusId === node.id ? null : node.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 ${
                        isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="w-4 shrink-0 font-mono text-[9px] text-slate-700">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300"
                        style={{
                          background: isActive ? hex : '#334155',
                          boxShadow: isActive ? `0 0 10px ${hex}` : 'none',
                        }}
                      />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[13px] font-semibold transition-colors ${
                            isActive ? 'text-white' : 'text-slate-400'
                          }`}
                        >
                          {node.label}
                        </span>
                        {node.sub && (
                          <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] text-slate-600">
                            {node.sub}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>

      {architecture.caption && (
        <p className="border-t border-white/8 px-5 py-3 text-center font-mono text-[10px] tracking-tight text-slate-600">
          {architecture.caption}
        </p>
      )}
    </div>
  )
}
