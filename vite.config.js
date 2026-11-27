import { defineConfig } from "vite";

export default defineConfig({
  root: "site",
  base: process.env.GITHUB_PAGES === "true" ? "/Mini-TailwindCSS/" : "/",
  publicDir: "public",
  build: {
    outDir: "../site-dist",
    emptyOutDir: true,
    target: "es2022",
  },
  server: {
    port: 5173,
    open: false,
  },
});
