/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // CaterPro palette: deep cardamom green, turmeric gold, chili red, cool paper.
        pine: {
          50: "#EEF5F2",
          100: "#D6E8E1",
          200: "#AED1C4",
          300: "#7DB3A1",
          400: "#4F9380",
          500: "#2F7561",
          600: "#235E4E",
          700: "#1B4B3F",
          800: "#143A31",
          900: "#0E2B24",
        },
        turmeric: {
          50: "#FFF8E5",
          100: "#FDEDBE",
          200: "#FAD97E",
          300: "#F5C23D",
          400: "#EBAA12",
          500: "#CC8F08",
          600: "#A87106",
        },
        chili: { 50: "#FDEEEC", 100: "#F9D3CF", 500: "#C23B2E", 600: "#A32F24", 700: "#82251C" },
        paper: "#F4F7F5",
        line: "#DCE4DF",
        ink: { DEFAULT: "#1E2A26", soft: "#4C5C56", faint: "#7A8A83" },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Figtree", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,58,49,0.06), 0 6px 18px -8px rgba(20,58,49,0.14)",
        lift: "0 10px 30px -12px rgba(20,58,49,0.28)",
      },
    },
  },
  plugins: [],
};
