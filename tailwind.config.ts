import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        border: "var(--border)",
        "accent-blue": "var(--accent-blue)",
        "accent-blue-bg": "var(--accent-blue-bg)",
        "accent-red": "var(--accent-red)",
        "accent-red-bg": "var(--accent-red-bg)",
        "accent-amber": "var(--accent-amber)",
        "accent-amber-bg": "var(--accent-amber-bg)",
        "accent-green": "var(--accent-green)",
        "accent-green-bg": "var(--accent-green-bg)",
        "accent-slate": "var(--accent-slate)",
        "accent-slate-bg": "var(--accent-slate-bg)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
