/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Values for each theme are in src/index.css.
        page: "rgb(var(--page) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
        leaf: "rgb(var(--leaf) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        tray: "rgb(var(--tray) / <alpha-value>)",
        key: "rgb(var(--key) / <alpha-value>)",
        edge: "rgb(var(--edge) / <alpha-value>)",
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
