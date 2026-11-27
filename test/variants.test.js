import { test } from "node:test";
import assert from "node:assert/strict";
import { rule } from "./helpers.js";

const cases = {
  "hover:bg-black": ".hover\\:bg-black:hover{background-color:#000000}",
  "focus-visible:outline-2": ".focus-visible\\:outline-2:focus-visible{outline-width:2px}",
  "first:pt-0": ".first\\:pt-0:first-child{padding-top:0px}",
  "odd:bg-zinc-50": ".odd\\:bg-zinc-50:nth-child(odd){background-color:#fafafa}",
  "disabled:opacity-50": ".disabled\\:opacity-50:disabled{opacity:0.5}",
  "placeholder:text-zinc-400": ".placeholder\\:text-zinc-400::placeholder{color:#a1a1aa}",
  "group-hover:block": ":where(.group:hover) .group-hover\\:block{display:block}",
  "group-hover/card:block": ":where(.group\\/card:hover) .group-hover\\/card\\:block{display:block}",
  "peer-checked:bg-indigo-600": ":where(.peer:checked) ~ .peer-checked\\:bg-indigo-600{background-color:#4f46e5}",
  "peer-[.is-dirty]:block": ":where(.peer.is-dirty) ~ .peer-\\[\\.is-dirty\\]\\:block{display:block}",
  "dark:bg-zinc-950": ".dark\\:bg-zinc-950:where(.dark, .dark *){background-color:#09090b}",
  "aria-expanded:hidden": '.aria-expanded\\:hidden[aria-expanded="true"]{display:none}',
  "data-[state=open]:flex": '.data-\\[state\\=open\\]\\:flex[data-state="open"]{display:flex}',
  "data-active:flex": ".data-active\\:flex[data-active]{display:flex}",
  "has-[:checked]:p-1": ".has-\\[\\:checked\\]\\:p-1:has(:checked){padding:0.25rem}",
  "not-last:mb-2": ".not-last\\:mb-2:not(:last-child){margin-bottom:0.5rem}",
  "nth-3:hidden": ".nth-3\\:hidden:nth-child(3){display:none}",
  "*:rounded-md": ":is(.\\*\\:rounded-md > *){border-radius:0.375rem}",
  "[&>svg]:size-4": ".\\[\\&\\>svg\\]\\:size-4>svg{width:1rem;height:1rem}",
  "[&_p]:mt-2": ".\\[\\&_p\\]\\:mt-2 p{margin-top:0.5rem}",
  "md:flex": "@media (min-width: 768px){.md\\:flex{display:flex}}",
  "max-md:hidden": "@media not all and (min-width: 768px){.max-md\\:hidden{display:none}}",
  "min-[900px]:p-8": "@media (min-width: 900px){.min-\\[900px\\]\\:p-8{padding:2rem}}",
  "motion-reduce:transition-none":
    "@media (prefers-reduced-motion: reduce){.motion-reduce\\:transition-none{transition-property:none}}",
  "supports-[display:grid]:grid": "@supports (display:grid){.supports-\\[display\\:grid\\]\\:grid{display:grid}}",
  "@lg:grid-cols-3":
    "@container (min-width: 32rem){.\\@lg\\:grid-cols-3{grid-template-columns:repeat(3, minmax(0, 1fr))}}",
  "print:hidden": "@media print{.print\\:hidden{display:none}}",
};

for (const [candidate, expected] of Object.entries(cases)) {
  test(`applies ${candidate}`, () => {
    assert.equal(rule(candidate), expected);
  });
}

test("stacks variants left to right", () => {
  assert.equal(
    rule("md:dark:hover:text-white"),
    "@media (min-width: 768px){.md\\:dark\\:hover\\:text-white:where(.dark, .dark *):hover{color:#ffffff}}",
  );
});

test("before and after inject the content variable", () => {
  const output = rule("after:ml-1");
  assert.match(output, /\.after\\:ml-1::after\{content:var\(--mt-content\);margin-left:0\.25rem\}/);
});

test("media dark mode is the default", () => {
  assert.equal(rule("dark:text-white", {}), "@media (prefers-color-scheme: dark){.dark\\:text-white{color:#ffffff}}");
});

test("custom selector dark mode", () => {
  assert.match(
    rule("dark:p-1", { darkMode: ["selector", '[data-theme="dark"]'] }),
    /:where\(\[data-theme="dark"\], \[data-theme="dark"\] \*\)/,
  );
});

test("unknown variants invalidate the candidate", () => {
  assert.equal(rule("wat:p-4"), "");
});

test("group variants accept selectors with nested selector lists", () => {
  assert.match(rule("group-open:hidden"), /^:where\(\.group:is\(\[open\], :popover-open, :open\)\) \.group-open\\:hidden\{display:none\}$/);
});

test("nth variants prefer the most specific family", () => {
  assert.match(rule("nth-last-2:hidden"), /:nth-last-child\(2\)/);
  assert.match(rule("nth-of-type-[3n]:hidden"), /:nth-of-type\(3n\)/);
  assert.match(rule("nth-last-of-type-1:hidden"), /:nth-last-of-type\(1\)/);
});
