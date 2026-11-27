export const siteConfig = {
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
        gh: {
          fg: "#1f2328",
          muted: "#59636e",
          gutter: "#8c959f",
          border: "#d1d9e0",
          subtle: "#f6f8fa",
          tag: "#116329",
          attr: "#0550ae",
          string: "#0a3069",
          keyword: "#cf222e",
          fn: "#8250df",
          selector: "#6639ba",
          comment: "#6e7781",
          blue: "#0969da",
        },
      },
      fontFamily: {
        sans: '"Inter", ui-sans-serif, system-ui, sans-serif',
        mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        display: '"Bricolage Grotesque", "Inter", ui-sans-serif, system-ui, sans-serif',
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        rise: "rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
        shine: "shine 6s ease-in-out infinite alternate",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        shine: { from: { "background-position": "0% 50%" }, to: { "background-position": "100% 50%" } },
        rise: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
    },
  },
};
