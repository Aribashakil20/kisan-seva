/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#2d5016',
        'secondary-green': '#3a6b1c',
        'accent-green': '#4a7c22',
        'light-green': '#5a8d28',
        'very-light-green': '#f1f5ec',
        'sage-green': '#4f7942',
        'emerald-green': '#2d5a3d',
        'forest-green': '#1a4d2e',
        'golden': '#d4a843',
        'amber': '#b8860b',
        'earth-brown': '#8b4513',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 2.5s ease-in-out infinite',
        'grow': 'grow 0.3s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(10deg)' },
          '75%': { transform: 'rotate(-10deg)' },
        },
        grow: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        },
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'green': '0 10px 25px rgba(45, 80, 22, 0.25)',
        'green-lg': '0 15px 35px rgba(74, 124, 34, 0.2)',
      }
    },
  },
  plugins: [],
}