/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#151814",
        muted: "#5B625A",
        line: "#DCE1D9",
        sage: "#EEF2EB",
        green: "#1C6545",
      },
      fontFamily: {
        sans: ["'Host Grotesk Variable'", "Arial", "sans-serif"],
        serif: ["'Libre Caslon Condensed'", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
