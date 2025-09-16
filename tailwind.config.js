/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{ts,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#024675',   // dark blue
        'accent': '#F15A2F',    // orange
        'dark-text': '#31353D', // dark grey
        'background': '#FEF1E0' // warm white
      }
    },
  },
  plugins: [],
}