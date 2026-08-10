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
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/15 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20">
              <span className="font-display text-[13px] font-extrabold tracking-tight text-fg">
                {site.initials}
              </span>
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-fg">{site.name}</p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-dim">{site.role}</p>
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
                    className="grid h-9 w-9 place-items-center rounded-xl border border-line/12 bg-line/[0.035] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/35 hover:text-acc-cyan"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* meta */}
          <div className="flex items-center gap-4">
            <p className="font-mono text-2xs tracking-tight text-dim">© 2026 {site.name}</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-xl border border-line/12 bg-line/[0.035] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line/30 hover:text-fg"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
