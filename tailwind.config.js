/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wagyu: {
          50: '#f2fcf5',
          100: '#e1f8e8',
          200: '#bbf0cf',
          300: '#86e0ad',
          400: '#4ace85',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        gold: '#fbbf24',
        silver: '#94a3b8',
        bronze: '#b45309',
      }
    },
  },
  plugins: [],
}