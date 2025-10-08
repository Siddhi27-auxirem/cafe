/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        brown: {
          50: '#FAF6F1',
          100: '#F0E6D9',
          200: '#E1D0BA',
          300: '#D2B99B',
          400: '#C3A27B',
          500: '#B48B5C',
          600: '#96744C',
          700: '#78593B', // Primary
          800: '#5A4029',
          900: '#3C2A1B',
        },
        cream: {
          50: '#FEFDF9', // Background
          100: '#F8F4E3',
          200: '#F2E9C7',
          300: '#ECDFA8',
          400: '#E6D489',
          500: '#E0CA6A',
        },
        orange: {
          100: '#FFEFD0',
          200: '#FFD8A0', // Accent
          300: '#FFC170',
          400: '#FFAA40',
          500: '#FF9310',
        },
      },
    },
  },
  plugins: [],
};