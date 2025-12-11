import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0f172a", // Slate 900
          light: "#1e293b",   // Slate 800
        },
        cta: {
          DEFAULT: "#3b82f6", // Blue 500
          hover: "#2563eb",   // Blue 600
        },
      },
    },
  },
  plugins: [],
};
export default config;
