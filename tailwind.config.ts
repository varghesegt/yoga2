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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: "#f6f7f6",
          100: "#e3e7e3",
          200: "#c7cfc7",
          300: "#a3b0a3",
          400: "#7d8f7d",
          500: "#627462",
          600: "#4d5d4d",
          700: "#404d40",
          800: "#363f36",
          900: "#2f362f",
          950: "#181c18",
        },
        sage: {
          50: "#f4f7f4",
          100: "#e6ede6",
          200: "#ced9ce",
          300: "#a9bca9",
          400: "#7d977d",
          500: "#5f7a5f",
          600: "#4a604a",
          700: "#3d4e3d",
          800: "#344034",
          900: "#2d362d",
          950: "#161c16",
        },
        beige: {
          50: "#faf9f7",
          100: "#f4f2ee",
          200: "#e8e4dc",
          300: "#d9d2c5",
          400: "#c7bdaa",
          500: "#b5a890",
          600: "#a39278",
          700: "#877a65",
          800: "#6f6554",
          900: "#5c5447",
          950: "#2f2a22",
        },
        grey: {
          50: "#f8f8f8",
          100: "#f0f0f0",
          200: "#e4e4e4",
          300: "#d1d1d1",
          400: "#b4b4b4",
          500: "#9a9a9a",
          600: "#818181",
          700: "#6a6a6a",
          800: "#5a5a5a",
          900: "#4a4a4a",
          950: "#2c2c2c",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
          "2xl": "6rem",
        },
      },
    },
  },
  plugins: [],
};
export default config;

