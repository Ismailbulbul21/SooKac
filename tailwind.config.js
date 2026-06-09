/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#129AE8',
          dark: '#0E7BB8',
        },
        accent: '#E8A020',
        surface: '#FFFFFF',
        'surface-muted': '#F8F7F5',
        text: {
          DEFAULT: '#1A1A1A',
          muted: '#A09890',
        },
      },
      fontFamily: {
        sans: ['Inter', 'DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
