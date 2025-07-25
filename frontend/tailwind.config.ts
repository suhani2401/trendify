// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FFD3AC",
        secondary: "#CCBEB1",
        accent: "#664C36",
        dark: "#331C08",
      },
    },
  },
  plugins: [],
};

export default config;
