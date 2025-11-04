module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#f5f2ec",
        card: "#f1e9d4",
        border: "#1f1d1a",
        accent: "#0a55c2",
        brand: "#cc0000",
        copy: "#222222",
        "copy-muted": "#4a4a4a",
        night: "#121212",
        "night-card": "#1e1f23",
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "4px 4px 0 0 rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
