import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sf-black':    '#0B0B0F',
        'sf-card':     '#141418',
        'sf-border':   '#26262C',
        'sf-lime':     '#C6FF3D',
        'sf-orange':   '#FF5A1F',
        'sf-fg':       '#F5F5F5',
        'sf-muted':    '#A8A8B3',
      },
      fontFamily: {
        display: ['var(--font-unbounded)', 'Russo One', 'sans-serif'],
        body:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 30s) linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
