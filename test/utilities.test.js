import { test } from "node:test";
import assert from "node:assert/strict";
import { rule } from "./helpers.js";

const transform =
  "transform:translate(var(--mt-translate-x), var(--mt-translate-y)) rotate(var(--mt-rotate)) skewX(var(--mt-skew-x)) skewY(var(--mt-skew-y)) scaleX(var(--mt-scale-x)) scaleY(var(--mt-scale-y))";

const cases = {
  "p-4": ".p-4{padding:1rem}",
  "px-2.5": ".px-2\\.5{padding-left:0.625rem;padding-right:0.625rem}",
  "p-13": ".p-13{padding:3.25rem}",
  "-mt-4": ".-mt-4{margin-top:-1rem}",
  "mx-auto": ".mx-auto{margin-left:auto;margin-right:auto}",
  "w-1/2": ".w-1\\/2{width:50%}",
  "w-screen": ".w-screen{width:100vw}",
  "h-dvh": ".h-dvh{height:100dvh}",
  "max-w-7xl": ".max-w-7xl{max-width:80rem}",
  "max-w-screen-md": ".max-w-screen-md{max-width:768px}",
  "size-10": ".size-10{width:2.5rem;height:2.5rem}",
  flex: ".flex{display:flex}",
  hidden: ".hidden{display:none}",
  "flex-1": ".flex-1{flex:1 1 0%}",
  "grid-cols-3": ".grid-cols-3{grid-template-columns:repeat(3, minmax(0, 1fr))}",
  "col-span-2": ".col-span-2{grid-column:span 2 / span 2}",
  "items-center": ".items-center{align-items:center}",
  "justify-between": ".justify-between{justify-content:space-between}",
  "gap-x-6": ".gap-x-6{column-gap:1.5rem}",
  "inset-0": ".inset-0{inset:0px}",
  "-translate-x-1/2": `.-translate-x-1\\/2{--mt-translate-x:-50%;${transform}}`,
  "z-50": ".z-50{z-index:50}",
  "text-sm": ".text-sm{font-size:0.875rem;line-height:1.25rem}",
  "text-lg/7": ".text-lg\\/7{font-size:1.125rem;line-height:1.75rem}",
  "text-[22px]": ".text-\\[22px\\]{font-size:22px}",
  "text-[#bada55]": ".text-\\[\\#bada55\\]{color:#bada55}",
  "text-slate-900": ".text-slate-900{color:#0f172a}",
  "font-semibold": ".font-semibold{font-weight:600}",
  "tracking-tight": ".tracking-tight{letter-spacing:-0.025em}",
  "leading-relaxed": ".leading-relaxed{line-height:1.625}",
  truncate: ".truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
  "line-clamp-3": ".line-clamp-3{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3}",
  "bg-white": ".bg-white{background-color:#ffffff}",
  "bg-sky-500/40": ".bg-sky-500\\/40{background-color:rgb(14 165 233 / 0.4)}",
  "bg-black/[.35]": ".bg-black\\/\\[\\.35\\]{background-color:rgb(0 0 0 / .35)}",
  "bg-[url(/hero.png)]": ".bg-\\[url\\(\\/hero\\.png\\)\\]{background-image:url(/hero.png)}",
  "bg-cover": ".bg-cover{background-size:cover}",
  "rounded-xl": ".rounded-xl{border-radius:0.75rem}",
  rounded: ".rounded{border-radius:0.25rem}",
  "rounded-t-lg": ".rounded-t-lg{border-top-left-radius:0.5rem;border-top-right-radius:0.5rem}",
  border: ".border{border-width:1px}",
  "border-2": ".border-2{border-width:2px}",
  "border-b-zinc-200": ".border-b-zinc-200{border-bottom-color:#e4e4e7}",
  "border-dashed": ".border-dashed{border-style:dashed}",
  "opacity-75": ".opacity-75{opacity:0.75}",
  "cursor-pointer": ".cursor-pointer{cursor:pointer}",
  "select-none": ".select-none{-webkit-user-select:none;user-select:none}",
  "duration-300": ".duration-300{--mt-duration:300ms;transition-duration:300ms}",
  "aspect-video": ".aspect-video{aspect-ratio:16 / 9}",
  "aspect-4/3": ".aspect-4\\/3{aspect-ratio:4 / 3}",
  "object-cover": ".object-cover{object-fit:cover}",
  "[mask-type:luminance]": ".\\[mask-type\\:luminance\\]{mask-type:luminance}",
  "w-[calc(100%-2rem)]": ".w-\\[calc\\(100\\%-2rem\\)\\]{width:calc(100% - 2rem)}",
  "grid-cols-[1fr_auto]": ".grid-cols-\\[1fr_auto\\]{grid-template-columns:1fr auto}",
  "bg-(--brand)": ".bg-\\(--brand\\){background-color:var(--brand)}",
};

for (const [candidate, expected] of Object.entries(cases)) {
  test(`compiles ${candidate}`, () => {
    assert.equal(rule(candidate), expected);
  });
}

test("rejects unknown utilities and misplaced modifiers", () => {
  for (const candidate of ["p-4/50", "bg-nope-500", "w-banana", "-p-4", "text-[1fr]"]) {
    assert.equal(rule(candidate), "", candidate);
  }
});

test("gradients compose from, via and to stops", () => {
  const output = rule("bg-linear-to-r from-indigo-500 via-sky-500 to-emerald-500");
  assert.match(output, /linear-gradient\(to right, var\(--mt-gradient-stops\)\)/);
  assert.match(output, /--mt-gradient-from:#6366f1 var\(--mt-gradient-from-position\)/);
  assert.match(output, /#0ea5e9 var\(--mt-gradient-via-position\)/);
  assert.match(output, /--mt-gradient-to:#10b981/);
});

test("shadow color reuses the colored shadow variable", () => {
  const output = rule("shadow-xl shadow-indigo-500/30");
  assert.match(output, /--mt-shadow-colored:0 20px 25px -5px var\(--mt-shadow-color\)/);
  assert.match(output, /--mt-shadow-color:rgb\(99 102 241 \/ 0\.3\)/);
});

test("animations emit their keyframes once", () => {
  const output = rule("animate-spin hover:animate-spin");
  assert.equal(output.match(/@keyframes spin/g).length, 1);
});

test("space and divide utilities target siblings", () => {
  assert.match(rule("space-y-4"), /\.space-y-4 > :not\(\[hidden\]\) ~ :not\(\[hidden\]\)\{margin-block-start:1rem\}/);
  assert.match(rule("divide-x"), /border-inline-start-width:1px/);
});

test("container emits responsive max widths", () => {
  const output = rule("container");
  assert.match(output, /\.container\{width:100%\}/);
  assert.match(output, /@media \(min-width: 1536px\)\{\.container\{max-width:1536px\}\}/);
});
