/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luma: {
          bg: '#FCFCFC',
          gold: '#D4AF37',
          obsidian: '#1A1A1A',
          gray: '#888888',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Outfit"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
