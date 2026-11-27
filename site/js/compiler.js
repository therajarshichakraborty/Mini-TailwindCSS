import { createEditor } from "./editor.js";
import { $, highlightCss, sanitize } from "./utils.js";

const snippets = [
  `<div class="rounded-3xl bg-white p-6 shadow-2xl shadow-indigo-500/20 ring-1 ring-black/5">
  <div class="flex items-center gap-4">
    <img class="size-14 rounded-2xl object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&q=70" alt="" />
    <div>
      <p class="text-lg font-semibold tracking-tight text-zinc-900">Sofia Lindqvist</p>
      <p class="text-sm text-zinc-500">Product designer, Stockholm</p>
    </div>
  </div>
  <p class="mt-5 text-[15px] leading-relaxed text-zinc-600">Designing calm interfaces for loud problems.</p>
  <div class="mt-6 flex gap-2">
    <button class="flex-1 rounded-xl bg-zinc-900 py-2.5 text-sm font-medium text-white hover:bg-zinc-700">Follow</button>
    <button class="rounded-xl border border-zinc-200 px-4 text-sm text-zinc-700 hover:bg-zinc-50">Message</button>
  </div>
</div>`,
  `<div class="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-px shadow-2xl shadow-violet-500/30">
  <div class="rounded-[23px] bg-zinc-950/90 p-6 text-white backdrop-blur">
    <p class="text-xs font-medium uppercase tracking-widest text-violet-300">Monthly revenue</p>
    <p class="mt-3 text-5xl font-semibold tracking-tighter">$48,290</p>
    <p class="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-300">+18.2% vs last month</p>
    <div class="mt-6 flex h-16 items-end gap-1.5">
      <div class="h-[40%] flex-1 rounded-md bg-white/15"></div>
      <div class="h-[55%] flex-1 rounded-md bg-white/15"></div>
      <div class="h-[45%] flex-1 rounded-md bg-white/15"></div>
      <div class="h-[70%] flex-1 rounded-md bg-white/20"></div>
      <div class="h-[62%] flex-1 rounded-md bg-white/20"></div>
      <div class="h-full flex-1 rounded-md bg-gradient-to-t from-violet-400 to-fuchsia-300"></div>
    </div>
  </div>
</div>`,
  `<div class="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-lg shadow-emerald-500/10">
  <div class="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-500 text-lg text-white">✓</div>
  <div class="flex-1">
    <p class="font-semibold text-emerald-950">Deployment succeeded</p>
    <p class="mt-1 text-sm leading-relaxed text-emerald-800/80">Your site is live at <span class="font-mono text-emerald-900 underline decoration-emerald-400 underline-offset-4">mini-tailwind.app</span></p>
    <div class="mt-4 flex gap-3 text-sm font-medium">
      <button class="rounded-lg bg-emerald-600 px-3 py-1.5 text-white hover:bg-emerald-700">Visit</button>
      <button class="text-emerald-700 hover:text-emerald-900">Dismiss</button>
    </div>
  </div>
</div>`,
];

export function initCompiler(engine) {
  const host = $('[data-editor="compiler"]');
  const preview = $("#compiler-preview");
  const output = $("#compiler-css");
  const meta = $("#compiler-meta");
  const status = $("#compiler-status");
  if (!host) return;

  let autoplay = true;
  let timer = null;
  let index = 0;

  function render(code) {
    preview.innerHTML = sanitize(code);
    const start = performance.now();
    const result = engine.generate(engine.extract(code), { preflight: false, detailed: true });
    const duration = performance.now() - start;
    output.innerHTML = highlightCss(result.css.replace(/^\*, ::before[\s\S]*?\n}\n\n?/, ""));
    meta.textContent = `${result.ruleCount} rules · ${duration.toFixed(2)} ms`;
  }

  const editor = createEditor(host, {
    label: "Live compiler input",
    onChange(code) {
      stop();
      render(code);
    },
  });

  editor.input.addEventListener("focus", stop);

  function stop() {
    if (!autoplay) return;
    autoplay = false;
    clearTimeout(timer);
    status.textContent = "Editing";
  }

  function type(target, position = 0) {
    if (!autoplay) return;
    const chunk = target[position] === " " && target[position + 1] === " " ? target.slice(position).match(/^ +/)[0].length : 1;
    const next = position + chunk;
    editor.value = target.slice(0, next);
    render(editor.value);
    if (next < target.length) {
      const char = target[next - 1];
      const delay = char === "\n" ? 70 : char === '"' ? 45 : 9 + Math.random() * 14;
      timer = setTimeout(() => type(target, next), delay);
    } else {
      timer = setTimeout(() => {
        index = (index + 1) % snippets.length;
        type(snippets[index]);
      }, 4200);
    }
  }

  $("#compiler-replay")?.addEventListener("click", () => {
    clearTimeout(timer);
    autoplay = true;
    status.textContent = "Live";
    index = (index + 1) % snippets.length;
    type(snippets[index]);
  });

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        type(snippets[0]);
      }
    },
    { threshold: 0.2 },
  );
  observer.observe(host);
}
