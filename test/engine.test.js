import { test } from "node:test";
import assert from "node:assert/strict";
import { createEngine } from "../src/index.js";
import { css } from "./helpers.js";

test("orders utilities by cascade position, not source order", () => {
  const output = css("px-2 p-4");
  assert.ok(output.indexOf(".p-4") < output.indexOf(".px-2"));
});

test("responsive rules land after base rules in breakpoint order", () => {
  const output = css("lg:p-8 p-2 sm:p-4 md:p-6");
  const positions = [".p-2", "640px", "768px", "1024px"].map((token) => output.indexOf(token));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
});

test("groups rules that share an at-rule", () => {
  const output = css("md:flex md:p-4 md:text-sm");
  assert.equal(output.match(/@media \(min-width: 768px\)/g).length, 1);
});

test("deduplicates candidates", () => {
  const output = css("p-4 p-4 p-4");
  assert.equal(output.match(/\.p-4\{/g).length, 1);
});

test("emits base variables only for features in use", () => {
  assert.doesNotMatch(css("p-4"), /--mt-translate-x/);
  assert.match(css("rotate-45"), /--mt-translate-x:0/);
  assert.doesNotMatch(css("rotate-45"), /--mt-blur/);
});

test("theme extend adds tokens without replacing defaults", () => {
  const engine = createEngine({ theme: { extend: { colors: { brand: { DEFAULT: "#ff3366", soft: "#ffe4ea" } }, spacing: { 18: "4.5rem" } } } });
  const output = engine.generate(["bg-brand", "text-brand-soft", "p-18", "bg-red-500"], { preflight: false, minify: true });
  assert.match(output, /\.bg-brand\{background-color:#ff3366\}/);
  assert.match(output, /\.text-brand-soft\{color:#ffe4ea\}/);
  assert.match(output, /\.p-18\{padding:4\.5rem\}/);
  assert.match(output, /\.bg-red-500/);
});

test("theme overrides replace a whole scale", () => {
  const engine = createEngine({ theme: { screens: { tablet: "700px" } } });
  assert.match(engine.generate(["tablet:p-1"], { preflight: false, minify: true }), /min-width: 700px/);
  assert.equal(engine.isValid("md:p-1"), false);
});

test("global important flag and selector strategy", () => {
  assert.match(css("p-1", { important: true }), /padding:0\.25rem !important/);
  assert.match(css("p-1", { important: "#app" }), /#app \.p-1\{/);
});

test("prefix option namespaces every utility", () => {
  const engine = createEngine({ prefix: "tw-" });
  const output = engine.generate(["tw-p-4", "md:tw-flex", "p-4"], { preflight: false, minify: true });
  assert.match(output, /\.tw-p-4\{padding:1rem\}/);
  assert.match(output, /\.md\\:tw-flex/);
  assert.doesNotMatch(output, /\.p-4/);
});

test("safelist and blocklist", () => {
  const engine = createEngine({ safelist: ["bg-red-500"], blocklist: ["p-4"] });
  const output = engine.generate(["p-4", "m-2"], { preflight: false, minify: true });
  assert.match(output, /bg-red-500/);
  assert.doesNotMatch(output, /\.p-4/);
});

test("plugins can register utilities", () => {
  const engine = createEngine({
    plugins: [
      (api) => {
        api.static("content-auto", { "content-visibility": "auto" });
        api.functional("tab", ({ value }) => (value && /^\d+$/.test(value.value) ? { "tab-size": value.value } : null));
      },
    ],
  });
  const output = engine.generate(["content-auto", "tab-4"], { preflight: false, minify: true });
  assert.match(output, /content-visibility:auto/);
  assert.match(output, /tab-size:4/);
});

test("preflight is included by default", () => {
  const engine = createEngine();
  assert.match(engine.generate(["p-4"]), /box-sizing:border-box/);
});

test("processCss expands directives, @apply and theme()", () => {
  const engine = createEngine();
  const input = `@tailwind base;\n@tailwind utilities;\n.btn { @apply px-4 py-2 rounded-lg hover:bg-indigo-600; color: theme(colors.indigo.500); }`;
  const output = engine.processCss(input, ["flex"], { preflight: false });
  assert.match(output, /\.flex \{\n  display: flex;\n\}/);
  assert.match(output, /\.btn \{ padding-left: 1rem; padding-right: 1rem; padding-top: 0\.5rem; padding-bottom: 0\.5rem; border-radius: 0\.5rem; color: #6366f1; \}/);
  assert.match(output, /\.btn:hover \{\n  background-color: #4f46e5;\n\}/);
});

test("@apply rejects unknown utilities", () => {
  const engine = createEngine();
  assert.throws(() => engine.processCss(".x { @apply nope; }"), /cannot @apply unknown utility "nope"/);
});

test("classList exposes the utility catalogue", () => {
  const list = createEngine().classList();
  assert.ok(list.length > 2000);
  for (const name of ["flex", "bg-sky-500", "p-4", "rounded-xl", "shadow-lg"]) assert.ok(list.includes(name), name);
});

test("compiles thousands of classes quickly", () => {
  const engine = createEngine();
  const candidates = engine.classList();
  const start = performance.now();
  engine.generate(candidates, { preflight: false });
  assert.ok(performance.now() - start < 2000);
});
