/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#050505',
          secondary: '#0B0B0B',
        },
        card: {
          DEFAULT: '#111111',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        text: {
          primary: '#F5F5F5',
          secondary: '#A1A1AA',
        },
        accent: {
          DEFAULT: '#CFFF04',
          soft: 'rgba(207, 255, 4, 0.18)',
          glow: 'rgba(207, 255, 4, 0.35)',
        },
        divider: 'rgba(255, 255, 255, 0.08)',
      },
      borderRadius: {
        'small': '14px',
        'medium': '20px',
        'large': '28px',
        'xl': '36px',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        futura: ['FuturaCondensed', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
        'glow-accent': '0 0 20px 0 rgba(207, 255, 4, 0.35)',
      }
    },
  },
  plugins: [],
}
