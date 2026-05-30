/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg:      "#0a0a0b",
        bg2:     "#111114",
        ink:     "#f5f5f4",
        ink2:    "#a8a8a3",
        ink3:    "#6b6b66",
        accent:  "#d4ff3a",
        accent2: "#ff6b3d",
      },
      fontFamily: {
        sans:  ['"Space Grotesk"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', '"Times New Roman"', "serif"],
        mono:  ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { container: "1100px" },
    },
  },
  plugins: [],
};
