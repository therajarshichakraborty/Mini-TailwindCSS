import { test } from "node:test";
import assert from "node:assert/strict";
import { extractCandidates, parseCandidate } from "../src/index.js";

test("splits variants at the top level only", () => {
  const parsed = parseCandidate("md:[&:hover]:bg-[url(a:b)]");
  assert.deepEqual(parsed.variants, ["md", "[&:hover]"]);
  assert.equal(parsed.base, "bg-[url(a:b)]");
});

test("detects important in both positions", () => {
  assert.equal(parseCandidate("!p-4").important, true);
  assert.equal(parseCandidate("p-4!").important, true);
  assert.equal(parseCandidate("p-4").important, false);
});

test("detects negative values", () => {
  const parsed = parseCandidate("-mt-4");
  assert.equal(parsed.negative, true);
  assert.equal(parsed.base, "mt-4");
});

test("splits modifiers outside of brackets", () => {
  assert.equal(parseCandidate("bg-red-500/50").modifier.value, "50");
  assert.equal(parseCandidate("bg-[url(/a/b.png)]").modifier, null);
  assert.equal(parseCandidate("text-sm/[22px]").modifier.value, "22px");
});

test("parses arbitrary properties", () => {
  const parsed = parseCandidate("[mask-type:luminance]");
  assert.equal(parsed.kind, "arbitrary");
  assert.equal(parsed.property, "mask-type");
  assert.equal(parsed.value, "luminance");
});

test("rejects unbalanced or empty input", () => {
  assert.equal(parseCandidate("bg-[red"), null);
  assert.equal(parseCandidate("md::p-4"), null);
  assert.equal(parseCandidate(""), null);
});

test("respects a configured prefix", () => {
  assert.equal(parseCandidate("p-4", "tw-"), null);
  assert.equal(parseCandidate("hover:tw-p-4", "tw-").base, "p-4");
});

test("extracts candidates from markup and scripts", () => {
  const tokens = extractCandidates(`<div class="flex md:grid bg-[#fff]"></div><script>el.className = 'p-4 hover:text-white'</script>`);
  for (const token of ["flex", "md:grid", "bg-[#fff]", "p-4", "hover:text-white"]) {
    assert.ok(tokens.has(token), `missing ${token}`);
  }
});
