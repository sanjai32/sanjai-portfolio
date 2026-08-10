/**
 * Central site configuration.
 * Replace the placeholder values below with real links before deploying.
 */
export const site = {
  name: 'Sanjai Kumar',
  initials: 'SK',
  role: 'Junior Software Developer',
  tagline: 'Full-Stack Development • Python • Django • AI/ML',
  location: 'India',

  links: {
    github: 'https://github.com/sanjai32', // TODO: replace with your profile URL
    linkedin: 'https://www.linkedin.com/in/sanjai-kumar-808126276/', // TODO: replace with your profile URL
    email: 'mailto:sanjaikumar964@gmail.com',
    resume: '/resume.pdf', // drop your PDF into /public as resume.pdf
  },
}

// `links.email` accepts either a bare address ("you@example.com") or a full
// "mailto:" URI. Without the scheme a browser treats the href as a relative
// path, so normalise it once here rather than at every call site.
if (site.links.email && !site.links.email.startsWith('mailto:')) {
  site.links.email = `mailto:${site.links.email}`
}

/** The address on its own, for display. */
export const emailAddress = site.links.email.replace(/^mailto:/, '')

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'ai', label: 'AI/ML' },
  { id: 'contact', label: 'Contact' },
]
