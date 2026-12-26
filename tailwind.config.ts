import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fcf8f2",
        oxblood: "#101828",
        crimson: "#e40014",
        pink: {
          soft: "#ffd4d8",
          light: "#fff2f3",
          blush: "#f3efe8",
          DEFAULT: "#ffd4d8",
        },
        powder: "#c7dff7",
        paleblue: "#e6f0fa",
        linen: "#ebe4d8",
      },
      fontFamily: {
        serif: ["var(--font-kalnia)", "Kalnia", "serif"],
        sans: ["var(--font-onest)", "Onest", "sans-serif"],
        script: ["var(--font-playwrite)", "Playwrite US Trad", "cursive"],
      },
      borderRadius: {
        "arch": "140px 140px 0 0",
        "arch-lg": "240px 240px 0 0",
      },
    },
  },
  plugins: [],
};

export default config;
