/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#E67817',
          dark: '#C45F0A',
          light: '#FFF3E8',
        }
      }
    },
  },
  plugins: [],
}
