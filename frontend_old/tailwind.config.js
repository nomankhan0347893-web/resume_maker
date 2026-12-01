module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1F4E79", // navy
        accent: "#D4AF37", // gold
        secondary: "#2F4F4F", // charcoal
        emerald: "#50C878",
        coral: "#FF7F50",
        sky: "#87CEEB",
      },
      backgroundImage: {
        "gradient-blob": "radial-gradient(at 20% 20%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
