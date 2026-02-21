/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#1b5e20",
        leaf: "#43a047",
        sun: "#ffb300",
        clay: "#ff6b6b",
      },
      fontFamily: {
        fraunces: ["Fraunces", "serif"],
        work: ["Work Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}

