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
        bg: {
          primary: "#070709",
          secondary: "#0e0e12",
          tertiary: "#141418",
        },
        accent: {
          cyan: "#00E5CC",
          purple: "#8B5CF6",
          glow: "rgba(0, 229, 204, 0.15)",
        },
        border: {
          subtle: "#1C1C24",
          medium: "#2A2A36",
        },
        text: {
          primary: "#F0EFF8",
          secondary: "#8884A0",
          muted: "#4A4860",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse at center, rgba(0, 229, 204, 0.08) 0%, transparent 70%)",
        "gradient-card":
          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
      },
      backgroundSize: {
        "grid-sm": "40px 40px",
        "grid-lg": "80px 80px",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "border-flow": "borderFlow 4s linear infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        borderFlow: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      boxShadow: {
        "glow-cyan": "0 0 40px rgba(0, 229, 204, 0.2)",
        "glow-sm": "0 0 20px rgba(0, 229, 204, 0.12)",
        "card-hover": "0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(0, 229, 204, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
