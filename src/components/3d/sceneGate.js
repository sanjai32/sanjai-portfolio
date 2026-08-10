import { useSyncExternalStore } from 'react'

/**
 * Global coordination for every WebGL canvas on the site.
 *
 * Two problems this solves:
 *
 * 1. **Covered pages.** Stage decides whether to render from its own
 *    IntersectionObserver, but that breaks down when a full-screen overlay
 *    opens: the page behind stops scrolling, so every canvas keeps whatever
 *    visibility state it had and keeps rendering underneath the overlay.
 *    Anything that covers the page calls `suspendScenes()`; scenes belonging to
 *    the overlay opt out with Stage's `priority` prop.
 *
 * 2. **Neighbouring scenes.** Sections are tall, but not so tall that two
 *    canvases can't share the viewport — which is exactly what happens partway
 *    through the PDF and scraping case studies, and it roughly halves the frame
 *    rate. So only one canvas is ever allowed to run: the one with the most of
 *    itself on screen, with `priority` stages always outranking the rest.
 */

/* ------------------------------------------------------------------ *
 * Suspend / release
 * ------------------------------------------------------------------ */

let depth = 0
const suspendListeners = new Set()

function notifySuspend() {
  const on = depth > 0
  if (typeof document !== 'undefined') {
    document.documentElement.toggleAttribute('data-scenes-suspended', on)
  }
  suspendListeners.forEach((fn) => fn())
}

/** Suspends background scenes. Returns the release function. */
export function suspendScenes() {
  depth += 1
  if (depth === 1) notifySuspend()

  let released = false
  return () => {
    if (released) return
    released = true
    depth = Math.max(0, depth - 1)
    if (depth === 0) notifySuspend()
  }
}

const subscribeSuspend = (fn) => {
  suspendListeners.add(fn)
  return () => suspendListeners.delete(fn)
}

export function useScenesSuspended() {
  return useSyncExternalStore(subscribeSuspend, () => depth > 0, () => false)
}

/* ------------------------------------------------------------------ *
 * Exclusive rendering — at most one live canvas
 * ------------------------------------------------------------------ */

const stages = new Map()
let activeId = null
const activeListeners = new Set()

function recomputeActive() {
  let best = null
  let bestScore = 0

  for (const [id, stage] of stages) {
    if (stage.ratio <= 0) continue
    if (depth > 0 && !stage.priority) continue // page is covered
    // `priority` wins outright; ratio only breaks ties within a rank.
    const score = (stage.priority ? 10 : 0) + stage.ratio
    if (score > bestScore) {
      bestScore = score
      best = id
    }
  }

  if (best !== activeId) {
    activeId = best
    activeListeners.forEach((fn) => fn())
  }
}

// A suspend/release also changes who is eligible to be active.
suspendListeners.add(recomputeActive)

/** Called by Stage whenever its intersection ratio changes. */
export function reportStage(id, ratio, priority) {
  stages.set(id, { ratio, priority })
  recomputeActive()
}

export function dropStage(id) {
  if (stages.delete(id)) recomputeActive()
}

const subscribeActive = (fn) => {
  activeListeners.add(fn)
  return () => activeListeners.delete(fn)
}

export function useIsActiveStage(id) {
  return useSyncExternalStore(subscribeActive, () => activeId === id, () => false)
}
