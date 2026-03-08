/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // dark green taken from Six Pack logo
        'brand-green': '#004726',
        // lime accent used for CTAs / highlights
        'brand-accent': '#7FD321',
        // slightly softer lime for hover / subtle fills
        'brand-accent-soft': '#B4F26C'
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'soft-xl':
          '0 20px 25px -5px rgba(15,23,42,0.65), 0 10px 10px -5px rgba(15,23,42,0.6)'
      }
    }
  },
  plugins: []
};

