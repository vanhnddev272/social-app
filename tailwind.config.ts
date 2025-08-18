// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5858FA",
        secondary: "#F5F7FA",
        accent: "#FF8C00",
        dark: "#1F1F1F",
        border: "#E5E7EB",
        text: {
          DEFAULT: "#333333",
          light: "#6B7280",
        },
        bg: {
          DEFAULT: "#FFFFFF",
          light: "#F9FAFB",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
