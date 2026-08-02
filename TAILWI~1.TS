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
        cream: "#FBF6EE",
        parchment: "#F3E9D8",
        rust: "#B5502F",
        rustDark: "#8F3D22",
        forest: "#3A4A34",
        forestDark: "#2A3527",
        charcoal: "#2B2420",
        gold: "#D4A24C",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(43, 36, 32, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
