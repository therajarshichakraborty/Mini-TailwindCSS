import terser from "@rollup/plugin-terser";

const minify = terser({
  format: { comments: false },
  compress: { passes: 2 },
});

export default [
  {
    input: "src/runtime/index.js",
    output: [
      { file: "dist/mini-tailwind.js", format: "iife", name: "MiniTailwindRuntime" },
      { file: "dist/mini-tailwind.min.js", format: "iife", name: "MiniTailwindRuntime", plugins: [minify] },
    ],
  },
  {
    input: "src/index.js",
    output: [
      { file: "dist/mini-tailwind.cjs", format: "cjs", exports: "named" },
      { file: "dist/mini-tailwind.mjs", format: "es" },
    ],
  },
];
