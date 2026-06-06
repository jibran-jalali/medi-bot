import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-instrument-sans)", "sans-serif"],
        display: ["var(--font-lora)", "serif"],
        mono: ["var(--font-jetbrains)", "monospace"]
      },
      colors: {
        background: "var(--bg-app)",
        panel: "var(--bg-left-panel)",
        card: "var(--bg-surface)",
        primary: "var(--accent-primary)",
        muted: "var(--text-secondary)"
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)"
      }
    }
  },
  plugins: []
};

export default config;
