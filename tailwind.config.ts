import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2563EB",
          blue: "#3B82F6",
          cyan: "#06B6D4",
          teal: "#14B8A6",
          purple: "#7C3AED",
          orange: "#F97316",
          success: "#22C55E",
          warning: "#FACC15",
        },
        surface: {
          white: "#FFFFFF",
          slate: "#F8FAFC",
          violet: "#F5F3FF",
          cyan: "#ECFEFF",
          amber: "#FFF7ED",
          pink: "#FDF2F8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Plus Jakarta Sans", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "sans-serif"],
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.25rem, 6vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        display: ["clamp(2rem, 5vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.12)",
        "glass-lg": "0 24px 64px -16px rgba(31, 38, 135, 0.18)",
        glow: "0 0 40px rgba(59, 130, 246, 0.35)",
        "glow-purple": "0 0 50px rgba(124, 58, 237, 0.35)",
        lift: "0 30px 60px -20px rgba(15, 23, 42, 0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-22px) translateX(8px)" },
        },
        aurora: {
          "0%": { transform: "translate(0,0) rotate(0deg) scale(1)" },
          "33%": { transform: "translate(40px,-30px) rotate(120deg) scale(1.1)" },
          "66%": { transform: "translate(-30px,20px) rotate(240deg) scale(0.95)" },
          "100%": { transform: "translate(0,0) rotate(360deg) scale(1)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(20px)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        aurora: "aurora 18s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        shimmer: "shimmer 2.5s infinite",
        "gradient-x": "gradient-x 6s ease infinite",
        "scroll-dot": "scroll-dot 1.8s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
