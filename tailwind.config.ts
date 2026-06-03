import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#050816',
        'surface-soft': '#0b1024',
        cyan: {
          neon: '#19f6ff',
        },
        magenta: {
          neon: '#ff2bd6',
        },
        purple: {
          neon: '#9b5cff',
        },
        blue: {
          electric: '#2f7dff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(25, 246, 255, 0.22)',
        magenta: '0 0 28px rgba(255, 43, 214, 0.18)',
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(rgba(25,246,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(155,92,255,.07) 1px, transparent 1px)',
        'scan-line': 'linear-gradient(rgba(255,255,255,.035) 50%, transparent 50%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
