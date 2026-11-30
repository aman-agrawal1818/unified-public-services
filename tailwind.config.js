/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0b0c0d',
          900: '#111314',
          850: '#16191a',
          800: '#1c2021',
          700: '#262b2c',
          600: '#353b3c',
          500: '#4a5152',
          400: '#6b7374',
        },
        ivory: {
          50: '#fdfcfa',
          100: '#f8f5ef',
          200: '#f0ebe0',
          300: '#e4dccb',
          400: '#cfc4ac',
        },
        copper: {
          300: '#e8b98a',
          400: '#d69a5f',
          500: '#c07f42',
          600: '#a1652f',
          700: '#7d4e22',
          800: '#5c3a1c',
        },
        emerald: {
          300: '#7fd6b2',
          400: '#4cbc8f',
          500: '#2f9e72',
          600: '#237a59',
          700: '#1b5c44',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'wave-1': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'wave-2': {
          '0%, 100%': { transform: 'scaleY(0.7)' },
          '50%': { transform: 'scaleY(0.25)' },
        },
        'wave-3': {
          '0%, 100%': { transform: 'scaleY(0.2)' },
          '50%': { transform: 'scaleY(0.9)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'wave-1': 'wave-1 0.9s ease-in-out infinite',
        'wave-2': 'wave-2 0.7s ease-in-out infinite',
        'wave-3': 'wave-3 1.1s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};
