/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: { short: { raw: "(max-height: 520px)" } },
      colors: {
        maroon: { DEFAULT: "#7a0a1e", deep: "#4f0614", dark: "#2e030b" },
        gold: { DEFAULT: "#d4a93a", soft: "#e8cf82", deep: "#a8801f" },
        cream: { DEFAULT: "#fdf9f2", warm: "#f6ecda" },
      },
      fontFamily: {
        display: ['"Yatra One"', '"Tiro Devanagari Hindi"', "serif"],
        body: ['"Tiro Devanagari Hindi"', "serif"],
        names: ['"Playfair Display"', "serif"],
        mono: ['"Cinzel"', "serif"],
      },
    },
  },
  plugins: [],
};
