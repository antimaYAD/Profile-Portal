import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#0d1117",
          subtle: "#161b22",
          inset: "#010409",
        },
        border: {
          DEFAULT: "#30363d",
          muted: "#21262d",
        },
        fg: {
          DEFAULT: "#c9d1d9",
          muted: "#8b949e",
          subtle: "#6e7681",
        },
        accent: {
          fg: "#58a6ff",
          emphasis: "#1f6feb",
          subtle: "#388bfd1a",
        },
        success: {
          fg: "#3fb950",
          emphasis: "#238636",
        },
        attention: {
          fg: "#d29922",
        },
        danger: {
          fg: "#f85149",
        },
        done: {
          fg: "#a371f7",
        },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "\"Segoe UI\"", "\"Noto Sans\"", "Helvetica", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "\"SF Mono\"", "Menlo", "Consolas", "\"Liberation Mono\"", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
