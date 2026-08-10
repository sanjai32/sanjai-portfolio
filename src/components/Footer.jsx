import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site'
import { Hairline } from './ui/Ambient'

const SOCIALS = [
  { label: 'GitHub', icon: Github, href: site.links.github, external: true },
  { label: 'LinkedIn', icon: Linkedin, href: site.links.linkedin, external: true },
  { label: 'Email', icon: Mail, href: site.links.email, external: false },
]

export default function Footer() {
  return (
    <footer className="relative">
      <Hairline />
      <div className="shell py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* identity */}
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/12 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20">
              <span className="font-display text-[13px] font-extrabold tracking-tight text-white">
                {site.initials}
              </span>
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-white">{site.name}</p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">{site.role}</p>
            </div>
          </div>

          {/* links */}
          <nav aria-label="Social links">
            <ul className="flex items-center gap-2">
              {SOCIALS.map(({ label, icon: Icon, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/35 hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* meta */}
          <div className="flex items-center gap-4">
            <p className="font-mono text-2xs tracking-tight text-slate-600">© 2026 {site.name}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-[10px] leading-relaxed tracking-tight text-slate-700">
          Built with React, Vite, Tailwind CSS, Framer Motion and React Three Fiber.
        </p>
      </div>
    </footer>
  )
}
