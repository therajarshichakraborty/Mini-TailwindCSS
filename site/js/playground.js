import { createEngine } from "../../src/index.js";
import { createEditor } from "./editor.js";
import { $, $$, copy, debounce, escapeHtml, highlightCss, sanitize, toast } from "./utils.js";

const presets = {
  Pricing: `<section class="grid min-h-screen place-items-center bg-zinc-50 p-6">
  <div class="grid w-full max-w-3xl gap-4 md:grid-cols-2">
    <div class="rounded-3xl border border-zinc-200 bg-white p-8">
      <p class="text-sm font-medium text-zinc-500">Starter</p>
      <p class="mt-4 text-5xl font-semibold tracking-tight text-zinc-900">$0<span class="text-base font-normal text-zinc-400">/mo</span></p>
      <ul class="mt-8 space-y-3 text-sm text-zinc-600">
        <li class="flex gap-3"><span class="text-emerald-500">✓</span> 3 projects</li>
        <li class="flex gap-3"><span class="text-emerald-500">✓</span> Community support</li>
      </ul>
      <button class="mt-8 w-full rounded-xl border border-zinc-200 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50">Get started</button>
    </div>
    <div class="relative rounded-3xl bg-zinc-950 p-8 text-white shadow-2xl shadow-indigo-500/30 ring-1 ring-white/10">
      <span class="absolute -top-3 right-8 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-semibold">Popular</span>
      <p class="text-sm font-medium text-indigo-300">Pro</p>
      <p class="mt-4 text-5xl font-semibold tracking-tight">$24<span class="text-base font-normal text-zinc-500">/mo</span></p>
      <ul class="mt-8 space-y-3 text-sm text-zinc-300">
        <li class="flex gap-3"><span class="text-indigo-400">✓</span> Unlimited projects</li>
        <li class="flex gap-3"><span class="text-indigo-400">✓</span> Priority support</li>
      </ul>
      <button class="mt-8 w-full rounded-xl bg-white py-3 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-100">Upgrade</button>
    </div>
  </div>
</section>`,
  "Sign in": `<main class="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-6">
  <form class="w-full max-w-sm rounded-3xl bg-white/80 p-8 shadow-xl shadow-sky-900/5 ring-1 ring-zinc-900/5 backdrop-blur">
    <div class="mx-auto grid size-12 place-items-center rounded-2xl bg-zinc-900 text-xl text-white">◆</div>
    <h1 class="mt-6 text-center text-2xl font-semibold tracking-tight text-zinc-900">Welcome back</h1>
    <p class="mt-1 text-center text-sm text-zinc-500">Sign in to continue to your workspace</p>
    <label class="mt-8 block text-sm font-medium text-zinc-700">Email</label>
    <input type="email" placeholder="you@company.com" class="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15" />
    <label class="mt-4 block text-sm font-medium text-zinc-700">Password</label>
    <input type="password" value="hunter22" class="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15" />
    <button class="mt-6 w-full rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-900/20 transition hover:-translate-y-px hover:bg-zinc-800 active:translate-y-0">Sign in</button>
    <p class="mt-6 text-center text-xs text-zinc-500">No account? <a href="#" class="font-medium text-sky-600 underline-offset-4 hover:underline">Create one</a></p>
  </form>
</main>`,
  Dashboard: `<div class="min-h-screen bg-zinc-950 p-6 text-white md:p-10">
  <div class="flex items-center justify-between">
    <h1 class="text-xl font-semibold tracking-tight">Overview</h1>
    <span class="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-400 ring-1 ring-white/10">Last 30 days</span>
  </div>
  <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <div class="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
      <p class="text-xs text-zinc-400">Revenue</p>
      <p class="mt-2 text-3xl font-semibold">$84.2k</p>
      <p class="mt-1 text-xs text-emerald-400">+12.4%</p>
    </div>
    <div class="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
      <p class="text-xs text-zinc-400">Active users</p>
      <p class="mt-2 text-3xl font-semibold">12,941</p>
      <p class="mt-1 text-xs text-emerald-400">+4.1%</p>
    </div>
    <div class="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
      <p class="text-xs text-zinc-400">Churn</p>
      <p class="mt-2 text-3xl font-semibold">1.8%</p>
      <p class="mt-1 text-xs text-rose-400">+0.2%</p>
    </div>
    <div class="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-5">
      <p class="text-xs text-violet-200">Goal</p>
      <p class="mt-2 text-3xl font-semibold">78%</p>
      <div class="mt-3 h-1.5 rounded-full bg-white/20"><div class="h-full w-[78%] rounded-full bg-white"></div></div>
    </div>
  </div>
</div>`,
  Article: `<article class="mx-auto max-w-2xl bg-white px-6 py-12">
  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=75&auto=format&fit=crop" alt="" class="aspect-[16/9] w-full rounded-2xl object-cover" />
  <div class="mt-8 flex items-center gap-3 text-sm text-zinc-500">
    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&q=70" alt="" class="size-9 rounded-full object-cover" />
    <span class="font-medium text-zinc-900">Daniel Okafor</span><span>·</span><time>Nov 27, 2026</time>
  </div>
  <h1 class="mt-4 text-4xl font-bold tracking-tight text-zinc-900 text-balance md:text-5xl">Designing offices people actually want to return to</h1>
  <p class="mt-6 text-lg leading-8 text-zinc-600 first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-bold first-letter:text-zinc-900">Light, acoustics and a door you can close. The fundamentals have not changed, but the way teams use space has.</p>
</article>`,
};

function documentFor(html, css) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&display=swap"><style>${css}body{font-family:Geist,ui-sans-serif,system-ui,sans-serif}</style></head><body>${sanitize(html)}</body></html>`;
}

function encode(value) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(value))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decode(value) {
  const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
}

export function initPlayground() {
  const host = $('[data-editor="playground"]');
  if (!host) return;

  const engine = createEngine();
  const frame = $("#playground-frame");
  const cssPanel = $("#playground-css");
  const previewWrap = $("#playground-preview-wrap");
  const meta = $("#playground-meta");
  const presetBar = $("#presets");
  let css = "";
  let active = "Pricing";

  const render = (code) => {
    const start = performance.now();
    const result = engine.generate(engine.extract(code), { detailed: true });
    const time = performance.now() - start;
    css = result.css;
    frame.srcdoc = documentFor(code, engine.generate(engine.extract(code), { minify: true }));
    cssPanel.innerHTML = highlightCss(engine.generate(engine.extract(code), { preflight: false }));
    meta.textContent = `${result.ruleCount} rules · ${time.toFixed(1)} ms`;
  };

  const schedule = debounce(render, 140);

  let initial = presets[active];
  const shared = /playground=([\w-]+)/.exec(location.hash);
  if (shared) {
    try {
      initial = decode(shared[1]);
      active = null;
    } catch {
      initial = presets[active];
    }
  }

  const editor = createEditor(host, { value: initial, label: "Playground HTML", onChange: schedule });

  presetBar.innerHTML = Object.keys(presets)
    .map((name) => `<button role="tab" data-preset="${escapeHtml(name)}" aria-selected="${name === active}" class="rounded-full border border-line px-4 py-2 text-sm text-muted transition-all hover:border-strong hover:text-fg aria-selected:border-brand-500/50 aria-selected:bg-brand-500/10 aria-selected:text-fg">${escapeHtml(name)}</button>`)
    .join("");

  presetBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-preset]");
    if (!button) return;
    active = button.dataset.preset;
    $$("[data-preset]", presetBar).forEach((item) => item.setAttribute("aria-selected", String(item === button)));
    editor.value = presets[active];
    render(editor.value);
  });

  $$("[data-output]").forEach((button) =>
    button.addEventListener("click", () => {
      const showCss = button.dataset.output === "css";
      $$("[data-output]").forEach((item) => item.setAttribute("aria-selected", String(item === button)));
      cssPanel.classList.toggle("hidden", !showCss);
      previewWrap.classList.toggle("invisible", showCss);
    }),
  );

  $$("[data-device]").forEach((button) =>
    button.addEventListener("click", () => {
      $$("[data-device]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      const width = button.dataset.device;
      frame.style.width = width === "100%" ? "100%" : `${width}px`;
    }),
  );

  $("#playground-copy").addEventListener("click", () => copy(css, "CSS copied to clipboard"));
  $("#playground-share").addEventListener("click", () => {
    const url = `${location.origin}${location.pathname}#playground=${encode(editor.value)}`;
    history.replaceState(null, "", url);
    copy(url, "Share link copied");
  });

  render(initial);
  if (shared) toast("Loaded shared snippet");
}
