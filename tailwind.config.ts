import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Nature Distilled — every value resolves to a token declared in app/tokens.css
        paper: 'var(--color-paper)',
        'paper-2': 'var(--color-paper-2)',
        'paper-3': 'var(--color-paper-3)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        muted: 'var(--color-muted)',
        rule: 'var(--color-rule)',
        accent: 'var(--color-accent)',
        'accent-fill': 'var(--color-accent-fill)',
        'accent-ink': 'var(--color-accent-ink)',
        sage: 'var(--color-sage)',
        ochre: 'var(--color-ochre)',
        'ochre-deep': 'var(--color-ochre-deep)',
        'ochre-deep-hover': 'var(--color-ochre-deep-hover)',
        forest: 'var(--color-forest)',
        error: 'var(--color-error)',
        whatsapp: 'var(--color-whatsapp)',
        backdrop: 'var(--color-backdrop)',
        'accent-hover': 'var(--color-accent-hover)',
        'accent-soft': 'var(--color-accent-soft)',
        'accent-line': 'var(--color-accent-line)',
        'accent-ring': 'var(--color-accent-ring)',
        'paper-blur': 'var(--color-paper-blur)',
        dim: 'var(--color-dim)',
        scrim: 'var(--color-scrim-strong)',
        'scrim-clear': 'var(--color-scrim-clear)',
        'onforest-line': 'var(--color-onforest-line)',
        'onforest-soft': 'var(--color-onforest-soft)',
        'paper-soft': 'var(--color-paper-soft)'
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        sans: ['var(--font-body)'],
        mono: ['var(--font-outlier)'],
      },
      fontSize: {
        'display-l': ['var(--text-hero)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        display: ['var(--text-display)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        section: ['var(--text-section)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        title: ['var(--text-title)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        lead: ['var(--text-lead)', { lineHeight: '1.6' }],
      },
      spacing: {
        gutter: 'var(--gutter)',
        'section-s': 'var(--section-gap-s)',
        section: 'var(--section-gap)',
        'section-l': 'var(--section-gap-l)',
        nav: 'var(--nav-h)',
      },
      maxWidth: {
        content: 'var(--container)',
        prose: '62ch',
        measure: '54ch',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
      },
      transitionDuration: {
        micro: '120ms',
        short: '220ms',
        long: '420ms',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      zIndex: {
        nav: '300',
        modal: '400',
        grain: '2147483000',
      },
    },
  },
  plugins: [],
}
export default config
