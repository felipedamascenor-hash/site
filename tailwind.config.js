/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'verde-escuro': '#1a3425',
        'gold': '#c4a862',
        'light-gold': '#d4bc80',
        'cream': '#f0ede6',
        'earthy-gray': '#7a7268',
        'deep-blue': '#1a2547',
        'site-bg': '#070e0a',
        'card-bg': '#0d1d14',
        'border-col': '#1a3425',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        brand: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c4a862 0%, #d4bc80 50%, #c4a862 100%)',
        'dark-gradient': 'linear-gradient(180deg, #070e0a 0%, #0a1710 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(196, 168, 98, 0.3)',
        'gold-glow-lg': '0 0 40px rgba(196, 168, 98, 0.4)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(196, 168, 98, 0.2)' },
          '50%': { boxShadow: '0 0 30px rgba(196, 168, 98, 0.5)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
