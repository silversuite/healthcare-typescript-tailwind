export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          light: '#1A2942',
          lighter: '#2A3952',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C547',
          dark: '#B8941F',
        },
        cream: '#FAF8F3',
        ivory: '#FFFFF0',
      },
      boxShadow: {
        'luxury': '0 10px 40px rgba(10, 22, 40, 0.08)',
        'luxury-lg': '0 20px 60px rgba(10, 22, 40, 0.12)',
      },
    },
  },
}