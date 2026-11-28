import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#07091D",
        electric: "#8B35FF",
        turmeric: "#FFC400",
        softwhite: "#F5F5FF",
      },
    },
  },
  plugins: [],
};

export default config;
