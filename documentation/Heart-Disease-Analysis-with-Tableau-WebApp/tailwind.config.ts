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
        "bg-deep": "#04080F",
        "bg-surface": "#0B1120",
        "accent-red": "#E63946",
        "accent-teal": "#2EC4B6",
        "accent-amber": "#F4A261",
        "accent-violet": "#7B61FF",
        "text-primary": "#F1F5F9",
        "text-muted": "#64748B",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        "dm-mono": ["var(--font-dm-mono)", "monospace"],
        bebas: ["var(--font-bebas)", "sans-serif"],
      },
      backgroundImage: {
        "glow-red":
          "radial-gradient(ellipse at center, rgba(230,57,70,0.25) 0%, transparent 70%)",
        "glow-teal":
          "radial-gradient(ellipse at center, rgba(46,196,182,0.2) 0%, transparent 70%)",
        "hero-grid":
          "linear-gradient(rgba(230,57,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.04) 1px, transparent 1px)",
      },
      animation: {
        "heart-pulse": "heartPulse 1.2s ease-in-out infinite",
        "ekg-draw": "ekgDraw 2.5s ease-in-out forwards",
        "float-in-left": "floatInLeft 0.8s ease-out forwards",
        "float-in-right": "floatInRight 0.8s ease-out forwards",
        glitch: "glitch 0.3s infinite",
      },
      keyframes: {
        heartPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": {
            transform: "scale(1.3)",
            opacity: "0.8",
            filter: "drop-shadow(0 0 8px #E63946)",
          },
        },
        floatInLeft: {
          from: { opacity: "0", transform: "translateX(-40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        floatInRight: {
          from: { opacity: "0", transform: "translateX(40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)", filter: "hue-rotate(30deg)" },
          "40%": { transform: "translate(2px, -2px)", filter: "hue-rotate(-30deg)" },
          "60%": { transform: "translate(-1px, 1px)" },
          "80%": { transform: "translate(1px, -1px)" },
          "100%": { transform: "translate(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
