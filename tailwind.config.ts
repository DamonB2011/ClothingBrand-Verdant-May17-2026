import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        verdant: {
          bg: "#faf9f7",
          sage: "#6b8a6f",
          "sage-dark": "#4d6550",
          "sage-light": "#8fa893",
          sand: "#e8e0d0",
          cream: "#f0ebe2",
          charcoal: "#2c2a27",
          stone: "#9e9790",
          mist: "#c8c0b4",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
