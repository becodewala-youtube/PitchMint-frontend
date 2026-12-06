/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        rainbow: "rainbow var(--speed, 2s) infinite linear",
        marqueeUp: 'marqueeUp 30s linear infinite',
        marqueeDown: 'marqueeDown 30s linear infinite',
        'shimmer-spin': 'shimmer-spin var(--speed, 3s) linear infinite',
        'shiny-sweep': 'shiny-sweep 3.2s ease-in-out infinite',
      },
      keyframes: {
        rainbow: {
          "0%": { "background-position": "0" },
          "100%": { "background-position": "200%" },
        },
        marqueeUp: {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        marqueeDown: {
          '0%': { transform: 'translateY(-50%)' },
          '100%': { transform: 'translateY(0%)' },
        },
        'shimmer-spin': {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        'shiny-sweep': {
          '0%': { transform: 'translateX(-140%) skewX(-20deg)' },
          '55%, 100%': { transform: 'translateX(240%) skewX(-20deg)' },
        },
      },
    },
  },
  plugins: [
    function({ addComponents, theme }) {
      addComponents({
        // Background Components
        '.bg-animated': {
          '@apply relative overflow-hidden': {},
        },
        // Layout Components
        '.page-container': {
          '@apply min-h-screen relative overflow-hidden': {},
        },
        '.content-wrapper': {
          '@apply relative z-10 py-4': {},
        },
        '.max-container': {
          '@apply max-w-7xl mx-auto px-2 sm:px-6 lg:px-8': {},
        },
      })
    }
  ],
};