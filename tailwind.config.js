/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      colors: {
        navy: {
          bg: '#070B1A',
          surface: '#0D1630',
          border: '#1E2F57',
        },
        brand: {
          accent: '#3B82F6',
          highlight: '#7DD3FC',
          text: '#E6EDF7',
          muted: '#94A3C0',
        },
      },
    },
  },
  plugins: [],
};
