import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,md,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--c-bg) / <alpha-value>)",
        foreground: "rgb(var(--c-fg) / <alpha-value>)",
        primary: "rgb(var(--c-fg) / <alpha-value>)",
        secondary: "rgb(var(--c-fg) / <alpha-value>)",
        tertiary: "rgb(var(--c-fg) / <alpha-value>)",
        neutral: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-bg) / <alpha-value>)",
        border: "rgb(var(--c-line) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--c-fg) / <alpha-value>)",
          foreground: "rgb(var(--c-bg) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["Untitled Sans", "Inter", "sans-serif"],
        display: ["aeonikPro", "Untitled Sans", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
export default config;
