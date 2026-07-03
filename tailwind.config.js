/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.js', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ember: {
          50: '#fff7ed',
          100: '#ffedd5',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        flame: {
          400: '#facc15',
          500: '#eab308',
        },
      },
    },
  },
  plugins: [],
};
