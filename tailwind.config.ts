import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        background: '#0A1727',
        dark: '#040D1C',
        surface: '#162333',
        'surface-secondary': '#182434',
        text: '#DBE8F0',
        muted: '#818B94',
        bronze: '#765C44',
        champagne: '#E7BD95',
        taupe: '#AC8A73',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        eyebrow: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.22em' }],
      },
      maxWidth: {
        container: '1320px',
      },
      transitionTimingFunction: {
        clinical: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      backgroundImage: {
        'hero-fade':
          'linear-gradient(90deg, #040D1C 0%, #040D1C 28%, rgba(4,13,28,0.72) 45%, rgba(4,13,28,0.28) 62%, rgba(4,13,28,0) 78%)',
        'hero-fade-mobile':
          'linear-gradient(180deg, rgba(4,13,28,0) 0%, rgba(4,13,28,0.55) 55%, #040D1C 92%)',
      },
      keyframes: {
        'draw-line': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'draw-line': 'draw-line 0.9s cubic-bezier(0.4,0,0.2,1) forwards',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.4,0,0.2,1) forwards',
      },
    },
  },
  plugins: [],
} satisfies Config
