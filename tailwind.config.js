/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#5C1A72",
          deep: "#3F114F",
          soft: "#7B348F",
        },
        ink: "#333333",
        gold: "#D4AF37",
        mist: "#F7F4F8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        condensed: ["var(--font-condensed)", "Arial Narrow", "sans-serif"],
      },
      boxShadow: {
        card: "0 16px 40px rgba(51, 51, 51, 0.08)",
      },
    },
  },
  plugins: [],
};
