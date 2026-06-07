import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: {
          1: "#0a0a0a",
          2: "#111111",
          3: "#161616",
        },
        border: {
          subtle: "#1e1e1e",
          emphasis: "#2a2a2a",
        },
        text: {
          primary: "#f5f5f7",
          secondary: "#86868b",
          tertiary: "#555555",
        },
        accent: {
          blue: "#61baff",
          dim: "#0a2b52",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Instrument Serif", "serif"],
      },
    },
  },
  plugins: [],
}

export default config
