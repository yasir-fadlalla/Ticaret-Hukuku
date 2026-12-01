/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        ar: ['"IBM Plex Sans Arabic"', '"Noto Naskh Arabic"', 'Tahoma', 'sans-serif'],
        tr: ['Inter', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f6f7fb',
          100: '#eceef6',
          200: '#d5d9ea',
          300: '#b0b8d6',
          400: '#8591bd',
          500: '#6571a6',
          600: '#4f598b',
          700: '#414871',
          800: '#383e5f',
          900: '#1f2337',
          950: '#141726',
        },
        accent: {
          50: '#fdf8ec',
          100: '#f9ecc9',
          200: '#f3d88f',
          300: '#ecbf54',
          400: '#e6a92e',
          500: '#d48a18',
          600: '#b86912',
          700: '#924c13',
          800: '#783d16',
          900: '#663316',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,23,38,.04), 0 4px 16px rgba(20,23,38,.06)',
      },
    },
  },
  plugins: [],
};
