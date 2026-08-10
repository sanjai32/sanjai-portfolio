import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrollProgress'

const SECTION_IDS = navLinks.map((l) => l.id)

export default function Navbar() {
  const scrolled = useScrolled(28)
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)

  // Lock the page behind the mobile sheet so the backdrop cannot scroll away.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-ink-800 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
        <div className="shell">
          <motion.nav
            aria-label="Primary"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 transition-all duration-500 ease-smooth sm:px-4 ${
              scrolled
                ? 'glass-strong shadow-[0_20px_50px_-30px_rgba(0,0,0,1)]'
                : 'border border-transparent bg-transparent'
            }`}
          >
            {/* Brand */}
            <a href="#home" onClick={go('home')} className="group flex items-center gap-3">
              <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-white/12 bg-gradient-to-br from-cyan-500/25 via-blue-600/20 to-violet-600/25">
                <span className="font-display text-[13px] font-extrabold tracking-tight text-white">
                  {site.initials}
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="font-display text-sm font-bold tracking-tight text-white">{site.name}</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                  {site.role}
                </span>
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center gap-0.5 lg:flex">
              {navLinks.map((link) => {
                const isActive = active === link.id
                return (
                  <li key={link.id} className="relative">
                    <a
                      href={`#${link.id}`}
                      onClick={go(link.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative block rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-lg border border-white/10 bg-white/[0.07]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <a
                href={site.links.resume}
                download
                className="hidden items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[13px] font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/[0.08] hover:text-white sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </a>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/25 hover:text-white lg:hidden"
              >
                {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </motion.nav>
        </div>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-ink-950/85 backdrop-blur-xl"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav"
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-[84px] overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-[0_40px_90px_-40px_rgba(0,0,0,1)]"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.3 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={go(link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-medium transition-colors ${
                        active === link.id
                          ? 'bg-white/[0.07] text-white'
                          : 'text-slate-400 active:bg-white/[0.04]'
                      }`}
                    >
                      {link.label}
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          active === link.id ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]' : 'bg-transparent'
                        }`}
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={site.links.resume}
                download
                className="btn-primary mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
