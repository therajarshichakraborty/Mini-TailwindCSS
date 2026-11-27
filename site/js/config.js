export const siteConfig = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        raised: "var(--raised)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        subtle: "var(--subtle)",
        line: "var(--line)",
        strong: "var(--line-strong)",
        mint: "#99ffe4",
        peach: "#ffc799",
      },
      fontFamily: {
        sans: '"Geist", ui-sans-serif, system-ui, sans-serif',
        mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        display: '"Instrument Serif", ui-serif, Georgia, serif',
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        rise: "rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        rise: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
    },
  },
};
