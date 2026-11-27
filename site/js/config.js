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
        brand: {
          50: "#f1f0ff",
          100: "#e5e3ff",
          200: "#cdcaff",
          300: "#aba5ff",
          400: "#8c82ff",
          500: "#7460fa",
          600: "#6442ef",
          700: "#5533d3",
          800: "#462caa",
          900: "#3b2a86",
          950: "#231850",
        },
      },
      fontFamily: {
        sans: '"Geist", ui-sans-serif, system-ui, sans-serif',
        mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        display: '"Instrument Serif", ui-serif, Georgia, serif',
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        aurora: "aurora 18s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
        blink: "blink 1.1s steps(2, start) infinite",
        rise: "rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 2.8s linear infinite",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        aurora: {
          "0%": { transform: "translate3d(-8%, -4%, 0) rotate(0deg) scale(1)" },
          "100%": { transform: "translate3d(8%, 6%, 0) rotate(24deg) scale(1.15)" },
        },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        blink: { to: { visibility: "hidden" } },
        rise: {
          from: { opacity: "0", transform: "translateY(16px)", filter: "blur(6px)" },
          to: { opacity: "1", transform: "none", filter: "blur(0)" },
        },
        shimmer: { from: { "background-position": "200% 0" }, to: { "background-position": "-200% 0" } },
      },
    },
  },
};
