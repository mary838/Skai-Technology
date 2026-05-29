import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "24px",
    },
    extend: {
      colors: {
        prussian: {
          DEFAULT: "#102E4A",
          deep: "#0b1f33",
          mid: "#1a3d5c",
          light: "#24506e",
        },
        accent: {
          DEFAULT: "#B02045",
          light: "#c42b50",
        },
        coral: "#e8456a",
      },
      fontFamily: {
        heading: ["Space Grotesk", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-dot": "pulseDot 2s infinite",
        "gradient-shift": "gradientShift 4s ease infinite",
        "float": "float 5s ease-in-out infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "glow-pulse": "glowPulse 2.5s infinite",
        "blink": "blink 0.8s step-end infinite",
        "morph": "morphBlob 15s ease-in-out infinite",
        "ripple": "ripple 0.8s ease-out",
        "breathe": "breathe 8s ease-in-out infinite",
        "rocket-bob": "rocketBob 6s ease-in-out infinite",
        "gradient-border": "borderDance 3s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 100%": { boxShadow: "0 0 8px rgba(34,197,94,0.4)" },
          "50%": { boxShadow: "0 0 20px rgba(34,197,94,0.6)" },
        },
        gradientShift: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(1.5deg)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(176,32,69,0.1)" },
          "50%": { boxShadow: "0 0 50px rgba(176,32,69,0.25)" },
        },
        blink: {
          "50%": { opacity: "0" },
        },
        morphBlob: {
          "0%, 100%": { borderRadius: "42% 58% 70% 30% / 45% 45% 55% 55%" },
          "25%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 70%" },
          "75%": { borderRadius: "55% 45% 50% 50% / 40% 65% 35% 60%" },
        },
        ripple: {
          "0%": { opacity: "0.4", transform: "scale(1)" },
          "100%": { opacity: "0", transform: "scale(2.5)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.5", transform: "translate(-50%, -50%) scale(1)" },
          "50%": { opacity: "1", transform: "translate(-50%, -50%) scale(1.1)" },
        },
        rocketBob: {
          "0%, 100%": { transform: "translateY(0) rotate(-30deg)" },
          "50%": { transform: "translateY(-6px) rotate(-28deg)" },
        },
        borderDance: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "200% 0%" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
