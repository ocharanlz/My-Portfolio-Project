/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Plus Jakarta Sans", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      colors: {
        lavender: {
          50: "#faf8ff",
          100: "#f3eeff",
          200: "#e9dfff",
          300: "#d6c2ff",
          400: "#b994ff",
          500: "#9863ff",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
        },
        ink: {
          DEFAULT: "#09090b",
          soft: "#27272a",
          muted: "#52525b",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(124, 58, 237, 0.14)",
        card: "0 4px 20px -4px rgba(124, 58, 237, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)",
      },
    },
  },
  plugins: [],
};
