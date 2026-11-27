import { $, $$, copy, escapeHtml, highlightCss, highlightHtml, highlightJs, highlightShell } from "./utils.js";

const installs = [
  {
    name: "CDN",
    language: "html",
    note: "Best for prototypes, demos and CodePen. The runtime watches the DOM and compiles new classes as they appear.",
    code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <script src="https://cdn.jsdelivr.net/npm/mini-tailwind-cli@2/dist/mini-tailwind.min.js"></script>
  </head>
  <body class="grid min-h-screen place-items-center bg-zinc-950">
    <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">
      Hello, world
    </h1>
  </body>
</html>`,
  },
  {
    name: "CLI",
    language: "shell",
    note: "Best for production. Scans your files and writes only the CSS you use. Zero runtime JavaScript.",
    code: `npm install -D mini-tailwind-cli

npx mini-tailwind init

npx mini-tailwind build -c "src/**/*.{html,js,jsx,tsx}" -o dist/app.css --minify

npx mini-tailwind build -i src/app.css -o dist/app.css --watch`,
  },
  {
    name: "Config",
    language: "js",
    note: "Extend the default theme or replace a scale entirely. The same file works for the CLI and the runtime.",
    code: `export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: { 500: "#7460fa", 600: "#6442ef" },
      },
      fontFamily: {
        display: '"Bricolage Grotesque", sans-serif',
      },
    },
  },
};`,
  },
  {
    name: "@apply",
    language: "css",
    note: "Compose utilities into your own classes. Variants work too and are emitted as separate rules.",
    code: `@tailwind base;
@tailwind utilities;

.btn {
  @apply inline-flex items-center rounded-xl px-4 py-2 font-medium;
  @apply bg-brand-500 text-white hover:bg-brand-600 focus-visible:ring-2;
}

.card {
  border-color: theme(colors.zinc.200);
}`,
  },
  {
    name: "JavaScript API",
    language: "js",
    note: "Embed the engine anywhere: server rendering, editors, design tools or your own bundler plugin.",
    code: `import { createEngine } from "mini-tailwind-cli";

const engine = createEngine({ darkMode: "class" });

const css = engine.generate(["p-4", "md:flex", "bg-sky-500/50"], {
  minify: true,
  preflight: false,
});

engine.isValid("hover:-translate-y-1");
engine.compile("dark:md:text-white");`,
  },
];

const faqs = [
  ["Is this a fork of Tailwind CSS?", "No. Mini Tailwind is an independent engine written from scratch. It speaks the same class language, so the Tailwind docs and your muscle memory transfer directly, but none of Tailwind's code is used."],
  ["How close is it to Tailwind's output?", "Very close. The spacing scale, palette, typography, shadows, variants, arbitrary values, opacity modifiers, important flags and negative values all follow Tailwind's conventions, and the output is ordered so the same classes win in the same situations."],
  ["Should I use the runtime in production?", "You can, and it is fast, but the CLI is the better default for production because it ships plain CSS with no JavaScript at all. The runtime is ideal for prototypes, CMS content and anything you cannot build ahead of time."],
  ["Does it work with React, Vue or Svelte?", "Yes. The CLI scans any text file, so JSX, templates and single-file components all work. The runtime watches the DOM, so it works with any framework or none."],
  ["Can I add my own utilities?", "Yes. Pass plugins in the config. Each plugin receives the registry and can add static utilities or functional ones that accept values, arbitrary values and modifiers."],
  ["What about browser support?", "All evergreen browsers. Output uses standard CSS; color modifiers on CSS variables rely on color-mix(), which every current browser supports."],
];

const highlighters = { html: highlightHtml, css: highlightCss, js: highlightJs, shell: highlightShell };

export function initInstall() {
  const tabs = $("#install-tabs");
  const code = $("#install-code");
  const note = $("#install-note");
  if (!tabs) return;
  let current = installs[0];

  tabs.innerHTML = installs
    .map((item, index) => `<button role="tab" data-install="${index}" aria-selected="${index === 0}" class="whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs text-subtle transition-colors hover:text-fg aria-selected:bg-white aria-selected:text-fg aria-selected:shadow-sm aria-selected:ring-1 aria-selected:ring-line">${escapeHtml(item.name)}</button>`)
    .join("");

  const show = (item) => {
    current = item;
    code.innerHTML = highlighters[item.language](item.code);
    note.textContent = item.note;
  };

  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-install]");
    if (!button) return;
    $$("[data-install]", tabs).forEach((tab) => tab.setAttribute("aria-selected", String(tab === button)));
    show(installs[Number(button.dataset.install)]);
  });

  $("#install-copy").addEventListener("click", () => copy(current.code));
  show(current);
}

export function initFaq() {
  const list = $("#faq-list");
  if (!list) return;
  list.innerHTML = faqs
    .map(
      ([question, answer], index) => `<details class="group py-2" ${index === 0 ? "open" : ""}>
        <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-medium tracking-tight transition-colors hover:text-violet-600 [&::-webkit-details-marker]:hidden">
          ${escapeHtml(question)}
          <span class="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-open:rotate-45 group-open:border-violet-200 group-open:bg-violet-50 group-open:text-violet-600">
            <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14" /></svg>
          </span>
        </summary>
        <p class="pb-5 pr-14 leading-relaxed text-muted">${escapeHtml(answer)}</p>
      </details>`,
    )
    .join("");
}
