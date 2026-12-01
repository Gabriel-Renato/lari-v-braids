/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wine: '#30080F',
        bordo: '#510D1D',
        marsala: '#701C30',
        gold: { DEFAULT: '#E9AC48', light: '#F5D18B' },
        sand: '#F4E4D1',
        cream: '#FFF8EF',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
    },
  },
  plugins: [],
}
