/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1f6",
          100: "#ffe4ee",
          200: "#ffcddd",
          300: "#ffabc7",
          400: "#ff7aa6",
          500: "#f5528d",
          600: "#de2d73",
          700: "#be1f5d",
          800: "#9d1d50",
          900: "#841d47",
        },
        ink: "#101828",
        cream: "#fff4f7",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(16, 24, 40, 0.12)",
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};
