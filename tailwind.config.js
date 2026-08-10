/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Theme-aware semantic colours. These resolve through the CSS custom
           properties in index.css, so light/dark is a token swap. */
        canvas: 'rgb(var(--c-bg) / <alpha-value>)',
        elev: 'rgb(var(--c-elev) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        body: 'rgb(var(--c-body) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        faint: 'rgb(var(--c-faint) / <alpha-value>)',
        dim: 'rgb(var(--c-dim) / <alpha-value>)',
        /* Accent text. Uses the lifted --t-* ramp, not the saturated brand
           values, so small coloured text stays legible on near-black. */
        acc: {
          cyan: 'rgb(var(--t-cyan) / <alpha-value>)',
          blue: 'rgb(var(--t-blue) / <alpha-value>)',
          violet: 'rgb(var(--t-violet) / <alpha-value>)',
          magenta: 'rgb(var(--t-magenta) / <alpha-value>)',
          emerald: 'rgb(var(--t-emerald) / <alpha-value>)',
        },
        ink: {
          950: '#050505',
          900: '#080808',
          850: '#0B0B0F',
          800: '#101016',
          700: '#16161d',
        },
        electric: {
          DEFAULT: '#3B82F6',
          soft: '#60A5FA',
          deep: '#1D4ED8',
        },
        cyan: {
          glow: '#22D3EE',
        },
        violet: {
          glow: '#8B5CF6',
        },
        magenta: {
          glow: '#D946EF',
        },
      },
      fontFamily: {
        sans: ['Inter var', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      maxWidth: {
        shell: '84rem',
      },
      backgroundImage: {
        'grid-fine':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'radial-fade': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
      backgroundSize: {
        grid: '64px 64px',
        'grid-sm': '32px 32px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(59,130,246,0.18), 0 20px 60px -20px rgba(59,130,246,0.45)',
        'glow-violet': '0 0 0 1px rgba(139,92,246,0.18), 0 20px 60px -20px rgba(139,92,246,0.45)',
        pane: '0 1px 0 0 rgba(255,255,255,0.05) inset, 0 30px 60px -30px rgba(0,0,0,0.9)',
        lift: '0 40px 90px -40px rgba(34,211,238,0.35), 0 1px 0 0 rgba(255,255,255,0.07) inset',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'float-y': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'sheen': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-24' },
        },
        'caret': {
          '0%, 45%': { opacity: '1' },
          '50%, 95%': { opacity: '0' },
        },
        'aurora': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(4%, -3%, 0) scale(1.08)' },
          '66%': { transform: 'translate3d(-3%, 4%, 0) scale(0.96)' },
        },
      },
      animation: {
        'float-y': 'float-y 7s ease-in-out infinite',
        sheen: 'sheen 1.1s cubic-bezier(0.22,1,0.36,1)',
        'dash-flow': 'dash-flow 1s linear infinite',
        caret: 'caret 1.1s steps(1) infinite',
        aurora: 'aurora 24s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
