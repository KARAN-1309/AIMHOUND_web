/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0F',
        gunmetal: '#12151E',
        hound: {
          crimson: '#FF1E27',
          glow: 'rgba(255, 30, 39, 0.55)',
        },
        radiant: {
          cyan: '#00F5D4',
        },
        spike: {
          amber: '#FFB800',
        },
        stark: '#F4F6F8',
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
