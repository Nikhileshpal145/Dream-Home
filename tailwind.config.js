/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0a09',
          900: '#11100e',
          850: '#14120f',
          800: '#191714',
          700: '#23201b',
        },
        gold: {
          DEFAULT: '#c9a86a',
          light: '#e4c893',
          soft: '#d8b77d',
          dark: '#9a7845',
        },
        ivory: {
          DEFAULT: '#f3ede2',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 24px 60px rgba(0,0,0,.48), inset 0 1px 0 rgba(255,255,255,.05)',
      },
    },
  },
  plugins: [],
};
