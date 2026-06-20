/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#080f1a',
        'dark-card': 'rgba(8, 15, 26, 0.9)',
        'dark-border': 'rgba(255, 255, 255, 0.1)',
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { 'box-shadow': '0 0 0 0 rgba(139, 92, 246, 0.7)' },
          '70%': { 'box-shadow': '0 0 0 20px rgba(139, 92, 246, 0)' },
          '100%': { 'box-shadow': '0 0 0 0 rgba(139, 92, 246, 0)' },
        },
      },
    },
  },
  plugins: [],
}
