/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          main: '#080D18',
          secondary: '#101827',
          card: '#141F30',
        },
        brand: {
          red: '#FF4757',
          darkRed: '#C91835',
          green: '#2ECC71',
          border: '#263347',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#AAB5C5',
          muted: '#64748B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-red': '0 0 25px -5px rgba(255, 71, 87, 0.4)',
        'glow-green': '0 0 25px -5px rgba(46, 204, 113, 0.4)',
        'glow-cyan': '0 0 25px -5px rgba(56, 189, 248, 0.4)',
        'glow-purple': '0 0 25px -5px rgba(168, 85, 247, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

