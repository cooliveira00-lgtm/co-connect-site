import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        navy: { 950: "#06152B", 900: "#0A1D38", 800: "#10284A", 700: "#173560" },
        electric: { DEFAULT: "#0878D1", 600: "#0878D1", 500: "#168FE5", 400: "#4AAAF0" },
        mist: { DEFAULT: "#F3F6FA", 300: "#AAB7C7" },
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        display: ['"Manrope Variable"', "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 40px -12px rgba(22,143,229,0.55)",
        card: "0 1px 2px rgba(6,21,43,0.06), 0 12px 32px -16px rgba(6,21,43,0.25)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(18px)" }, "100%": { opacity: "1", transform: "none" } },
      },
      animation: { "fade-up": "fade-up .7s cubic-bezier(.2,.7,.2,1) both" },
    },
  },
  plugins: [],
} satisfies Config;
