/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#92d050',
          dark: '#7ab83a',
          light: '#a8d870',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
      },
      fontSize: {
        'h1': ['4.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'h2': ['3.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['2.5rem', { lineHeight: '1.25', fontWeight: '600' }],
        'h4': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      keyframes: {
        'cell-ripple': {
          '0%': {
            opacity: '0.4',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '1',
            transform: 'scale(1.05)',
          },
          '100%': {
            opacity: '0.4',
            transform: 'scale(1)',
          },
        },
      },
      animation: {
        'cell-ripple': 'cell-ripple var(--duration, 500ms) ease-out var(--delay, 0ms)',
      },
    },
  },
  plugins: [],
}
