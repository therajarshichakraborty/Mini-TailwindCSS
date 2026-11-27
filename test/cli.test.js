import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build, parseArgs } from "../src/cli/index.js";
import { globToRegExp, matchFiles } from "../src/cli/glob.js";

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "mini-tailwind-"));
  mkdirSync(join(root, "src", "components"), { recursive: true });
  mkdirSync(join(root, "node_modules", "pkg"), { recursive: true });
  writeFileSync(join(root, "index.html"), `<main class="p-4 md:flex"></main>`);
  writeFileSync(join(root, "src", "components", "Button.jsx"), `export const Button = () => <button className="rounded-lg bg-indigo-600 hover:bg-indigo-500" />;`);
  writeFileSync(join(root, "node_modules", "pkg", "index.html"), `<div class="bg-red-500"></div>`);
  return root;
}

test("parses flags", () => {
  const options = parseArgs(["build", "-c", "a.html,b/**/*.js", "-o", "out.css", "--minify", "--no-preflight"]);
  assert.deepEqual(options.content, ["a.html", "b/**/*.js"]);
  assert.equal(options.output, "out.css");
  assert.equal(options.minify, true);
  assert.equal(options.preflight, false);
});

test("rejects unknown flags", () => {
  assert.throws(() => parseArgs(["build", "--nope"]), /Unknown option/);
});

test("glob patterns", () => {
  assert.ok(globToRegExp("src/**/*.js").test("src/a/b/c.js"));
  assert.ok(globToRegExp("src/**/*.js").test("src/c.js"));
  assert.ok(!globToRegExp("src/*.js").test("src/a/c.js"));
});

test("matches files, expanding braces and skipping node_modules", () => {
  const root = fixture();
  try {
    const files = matchFiles(["./index.html", "src/**/*.{jsx,tsx}", "**/*.html"], root).map((file) => file.replace(root, "").replace(/\\/g, "/"));
    assert.ok(files.includes("/index.html"));
    assert.ok(files.includes("/src/components/Button.jsx"));
    assert.ok(!files.some((file) => file.includes("node_modules")));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("builds css from content and writes the output file", async () => {
  const root = fixture();
  try {
    const outcome = await build({ content: ["index.html", "src/**/*.jsx"], output: "dist/out.css", minify: true, preflight: false }, root);
    const written = readFileSync(join(root, "dist", "out.css"), "utf8");
    assert.equal(written.trim(), outcome.css);
    for (const token of [".p-4{", ".rounded-lg{", ".hover\\:bg-indigo-500:hover", "@media (min-width: 768px)"]) {
      assert.ok(written.includes(token), token);
    }
    assert.ok(!written.includes("bg-red-500"));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("reads content and theme from a config file", async () => {
  const root = fixture();
  try {
    writeFileSync(
      join(root, "mini-tailwind.config.js"),
      `export default { content: ["index.html"], theme: { extend: { colors: { brand: "#123456" } } } };`,
    );
    writeFileSync(join(root, "index.html"), `<p class="text-brand"></p>`);
    const outcome = await build({ content: [], minify: true, preflight: false }, root);
    assert.match(outcome.css, /\.text-brand\{color:#123456\}/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("errors when there is nothing to scan", async () => {
  const root = mkdtempSync(join(tmpdir(), "mini-tailwind-"));
  try {
    await assert.rejects(build({ content: [] }, root), /No content to scan/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
