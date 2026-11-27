import { $, $$, formatNumber } from "./utils.js";

const variants = [
  "hover:",
  "focus-visible:",
  "active:",
  "disabled:",
  "group-hover:",
  "peer-checked:",
  "has-[:checked]:",
  "aria-expanded:",
  "data-[state=open]:",
  "first:",
  "odd:",
  "*:",
  "before:",
  "placeholder:",
  "md:",
  "max-lg:",
  "min-[900px]:",
  "@md:",
  "dark:",
  "motion-safe:",
  "print:",
  "supports-[display:grid]:",
  "[&>svg]:",
  "not-last:",
];

const frameworks = ["Plain HTML", "React", "Vue", "Svelte", "Astro", "Solid", "Preact", "Lit", "Alpine.js", "htmx", "Next.js", "Nuxt", "Eleventy", "Hugo", "Rails", "Laravel", "Django", "Phoenix"];

const dots = ["bg-sky-500", "bg-violet-500", "bg-pink-500", "bg-amber-500", "bg-emerald-500", "bg-indigo-500"];

export function initMarquee() {
  const track = $("#marquee");
  if (!track) return;
  const items = frameworks
    .map((name, index) => `<span class="flex items-center gap-3"><span class="size-1.5 rounded-full ${dots[index % dots.length]}"></span>${name}</span>`)
    .join("");
  track.innerHTML = items + items;
}

export function initVariantChips(runtime) {
  const container = $("#variant-chips");
  if (!container) return;
  container.innerHTML = variants
    .map((variant) => `<span data-chip class="rounded-full border border-line bg-raised/50 px-3 py-1.5 font-mono text-[12px] text-muted transition-all duration-500">${variant}</span>`)
    .join("");
  const chips = $$("[data-chip]", container);
  const palettes = [
    ["border-sky-200", "bg-sky-50", "text-sky-700"],
    ["border-violet-200", "bg-violet-50", "text-violet-700"],
    ["border-pink-200", "bg-pink-50", "text-pink-700"],
    ["border-emerald-200", "bg-emerald-50", "text-emerald-700"],
    ["border-amber-200", "bg-amber-50", "text-amber-700"],
  ];
  const all = palettes.flat();
  let index = 0;
  setInterval(() => {
    chips.forEach((chip) => chip.classList.remove(...all));
    for (let offset = 0; offset < 3; offset++) chips[(index + offset * 7) % chips.length].classList.add(...palettes[(index + offset) % palettes.length]);
    index = (index + 1) % chips.length;
  }, 900);
  const count = $("#variant-count");
  if (count) count.textContent = `${runtime.engine.variantNames().length + 12}+ variants`;
}

export function initStats(runtime) {
  const set = (name, value) => {
    for (const element of $$(`[data-stat="${name}"]`)) element.textContent = value;
  };
  const update = (stats) => {
    set("classes", formatNumber(stats.classes));
    set("rules", formatNumber(stats.rules));
    set("kb", ((stats.bytes ?? 0) / 1024).toFixed(1));
    set("builds", formatNumber(stats.builds));
  };
  update(runtime.stats);
  const initial = runtime.stats.initialDuration ?? runtime.stats.duration;
  set("duration", initial < 0.1 ? "<0.1" : initial.toFixed(1));
  set("catalogue", formatNumber(runtime.classList().length));
  runtime.onBuild(update);
}

export function initContainerDemo() {
  const frame = $("#cq-frame");
  const width = $("#cq-width");
  const label = $("#cq-label");
  if (!frame) return;
  const inner = frame.querySelector(".\\@container");
  const observer = new ResizeObserver(() => {
    const size = Math.round(inner.getBoundingClientRect().width);
    width.textContent = size;
    label.textContent = size >= 576 ? "@xl" : size >= 448 ? "@md" : "base";
  });
  observer.observe(inner);
}

export function initArbitrary() {
  const shape = $("#arbitrary-shape");
  const code = $("#arbitrary-class");
  if (!shape) return;
  const controls = Object.fromEntries($$("[data-control]").map((input) => [input.dataset.control, input]));
  const outputs = Object.fromEntries($$("[data-out]").map((element) => [element.dataset.out, element]));

  const apply = () => {
    const radius = controls.radius.value;
    const rotate = controls.rotate.value;
    const size = controls.size.value;
    const classes = [`size-[${size}px]`, `rounded-[${radius}px]`, `rotate-[${rotate}deg]`];
    shape.className = `bg-[linear-gradient(135deg,#38bdf8,#8b5cf6_55%,#ec4899)] shadow-[0_24px_50px_-20px_rgb(139_92_246/0.6)] transition-all duration-150 ${classes.join(" ")}`;
    code.textContent = classes.join(" ");
    outputs.radius.textContent = `${radius}px`;
    outputs.rotate.textContent = `${rotate}deg`;
    outputs.size.textContent = `${size}px`;
  };

  Object.values(controls).forEach((input) => input.addEventListener("input", apply));
  apply();
}

export function initOpacity() {
  const bars = $("#opacity-bars");
  const control = $("#opacity-control");
  const value = $("#opacity-value");
  if (!bars) return;
  const render = () => {
    const max = Number(control.value);
    value.textContent = max;
    bars.innerHTML = Array.from({ length: 10 }, (_, index) => {
      const step = Math.round((max * (index + 1)) / 10);
      return `<div class="h-[${30 + index * 7}%] flex-1 rounded-lg bg-violet-500/${step} transition-all duration-300"></div>`;
    }).join("");
  };
  control.addEventListener("input", render);
  render();
}

export function initThemeDemo() {
  const card = $("#theme-demo");
  const toggle = $("#theme-demo-toggle");
  if (!card) return;
  const flip = () => card.setAttribute("data-mode", card.dataset.mode === "dark" ? "light" : "dark");
  toggle.addEventListener("click", flip);
  let interval = setInterval(flip, 3200);
  toggle.addEventListener("click", () => clearInterval(interval), { once: true });
}

export function initWaveform() {
  const wave = $("#waveform");
  if (!wave) return;
  const heights = Array.from({ length: 56 }, (_, index) => Math.round(25 + Math.abs(Math.sin(index * 0.55) * 55 + Math.cos(index * 1.7) * 20)));
  wave.innerHTML = heights
    .map((height, index) => `<span class="h-[${Math.min(height, 100)}%] flex-1 rounded-full ${index < 20 ? "bg-violet-500" : "bg-fg/15"}"></span>`)
    .join("");
}
