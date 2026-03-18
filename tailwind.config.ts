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
        background: "#07070f",
        foreground: "#f0eeea",
        electricBlue: "#4f8ef7",
        cyanGlow: "#22d3ee",
        amber: "#f5a623",
        purple: "#a78bfa",
      },
      fontFamily: {
        clash: ["Clash Display", "sans-serif"],
        sora: ["Sora", "sans-serif"],
      },
      animation: {
        "glow-pulse": "glowPulse 2s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
        grain: "grain 8s steps(10) infinite",
        "film-spin": "spin 10s linear infinite",
      },
      keyframes: {
        glowPulse: {
          "0%": { textShadow: "0 0 10px rgba(79, 142, 247, 0.4), 0 0 20px rgba(79, 142, 247, 0.2)" },
          "100%": { textShadow: "0 0 20px rgba(79, 142, 247, 0.8), 0 0 40px rgba(79, 142, 247, 0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "20%": { transform: "translate(-10%, 5%)" },
          "30%": { transform: "translate(5%, -10%)" },
          "40%": { transform: "translate(-5%, 15%)" },
          "50%": { transform: "translate(-10%, 5%)" },
          "60%": { transform: "translate(15%, 0)" },
          "70%": { transform: "translate(0, 10%)" },
          "80%": { transform: "translate(-15%, 0)" },
          "90%": { transform: "translate(10%, 5%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
