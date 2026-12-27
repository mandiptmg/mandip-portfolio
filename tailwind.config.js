/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#F8F7F4",
        accent: { DEFAULT: "#00b4d8", dark: "#0096c7", light: "#48cae4" },
        charcoal: "#222222",
        muted: "#777777",
      },
      fontFamily: {
        heading: ['"Playfair Display"', "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.22em" },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1.12)" },
        },
        scrollDot: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(18px)", opacity: "0" },
        },
      },
      animation: {
        kenburns: "kenburns 24s ease-in-out infinite alternate",
        scrollDot: "scrollDot 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
