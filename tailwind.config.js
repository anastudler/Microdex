/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Deep bioluminescence dark theme
        base: {
          950: '#050c14',
          900: '#0a1628',
          800: '#0f2240',
          700: '#152e58',
        },
        teal: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        bacteria: {
          DEFAULT: '#4ade80',
          dark: '#16a34a',
        },
        fungi: {
          DEFAULT: '#c084fc',
          dark: '#9333ea',
        },
        danger: {
          DEFAULT: '#f87171',
          dark: '#dc2626',
        },
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(45,212,191,0.03) 1px, transparent 1px), linear-gradient(to right, rgba(45,212,191,0.03) 1px, transparent 1px)",
        'glow-teal': 'radial-gradient(ellipse at 50% 0%, rgba(45,212,191,0.15) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '32px 32px',
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(45,212,191,0.25)',
        'glow-md': '0 0 24px rgba(45,212,191,0.35)',
        'glow-lg': '0 0 48px rgba(45,212,191,0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
