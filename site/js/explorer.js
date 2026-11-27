import { palette, paletteNames, shadeScale } from "../../src/index.js";
import { $, $$, copy, debounce, escapeHtml, formatNumber, highlightCss } from "./utils.js";

const categories = {
  All: () => true,
  Layout: (name) => /^(container|block|inline|flex$|grid$|hidden|contents|flow-root|table|list-item|static|fixed|absolute|relative|sticky|inset|top|right|bottom|left|start|end|z|float|clear|isolat|object|overflow|overscroll|visible|invisible|collapse|box|columns|break|aspect|order|col|row)/.test(name),
  Spacing: (name) => /^(-?(p|px|py|ps|pe|pt|pr|pb|pl|m|mx|my|ms|me|mt|mr|mb|ml)-|space-|gap)/.test(name),
  Sizing: (name) => /^(w-|h-|size-|min-w|min-h|max-w|max-h)/.test(name),
  Typography: (name) => /^(font|text-(xs|sm|base|lg|\dxl|left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)|leading|tracking|uppercase|lowercase|capitalize|italic|underline|line-|decoration|truncate|whitespace|indent|align|list|break-|hyphens|antialiased)/.test(name),
  Color: (name) => /^(bg|text|border|ring|from|via|to|fill|stroke|accent|caret|decoration|outline|shadow|divide)-(inherit|current|transparent|black|white|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)/.test(name),
  Borders: (name) => /^(rounded|border|divide|outline|ring)/.test(name),
  Effects: (name) => /^(shadow|opacity|mix-blend|bg-blend|blur|brightness|contrast|grayscale|hue-rotate|invert|saturate|sepia|drop-shadow|backdrop|filter)/.test(name),
  Motion: (name) => /^(transition|duration|ease|delay|animate|translate|rotate|scale|skew|origin|transform|perspective)/.test(name),
};

export function initExplorer(engine) {
  const search = $("#explorer-search");
  const results = $("#explorer-results");
  const output = $("#explorer-output");
  const selected = $("#explorer-selected");
  const count = $("#explorer-count");
  const chips = $("#explorer-categories");
  if (!search) return;

  const all = engine.classList();
  let category = "All";
  let current = "p-4";

  const swatch = (name) => {
    const match = /^(?:bg|text|border|ring|from|via|to|fill|stroke|accent|caret|decoration|outline|shadow|divide)-(.+)$/.exec(name);
    const color = match && engine.colors[match[1]];
    if (!color || !/^#/.test(color)) return "";
    return `<span class="size-3 shrink-0 rounded-[4px] ring-1 ring-inset ring-fg/10 bg-${match[1]}"></span>`;
  };

  const show = (candidate) => {
    current = candidate;
    selected.textContent = candidate;
    const css = engine.generate([candidate], { preflight: false });
    output.innerHTML = css ? highlightCss(css) : `<span class="text-zinc-500">${escapeHtml(candidate)} does not compile to anything yet.</span>`;
    $$("[data-candidate]", results).forEach((item) => item.setAttribute("aria-selected", String(item.dataset.candidate === candidate)));
  };

  const render = () => {
    const query = search.value.trim().toLowerCase();
    const filter = categories[category];
    let matches = all.filter((name) => filter(name) && (!query || name.includes(query.split(":").pop())));
    if (query && engine.isValid(query) && !matches.includes(query)) matches = [query, ...matches];
    count.textContent = `${formatNumber(matches.length)} of ${formatNumber(all.length)} utilities${matches.length > 150 ? ", showing 150" : ""}`;
    results.innerHTML = matches
      .slice(0, 150)
      .map(
        (name) =>
          `<button data-candidate="${escapeHtml(name)}" aria-selected="false" class="flex min-w-0 items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-left font-mono text-[12px] text-muted transition-colors hover:border-strong hover:text-fg aria-selected:border-brand-500/50 aria-selected:bg-brand-500/10 aria-selected:text-fg">${swatch(name)}<span class="truncate">${escapeHtml(name)}</span></button>`,
      )
      .join("");
    if (query && engine.isValid(query)) show(query);
    else show(current);
  };

  chips.innerHTML = Object.keys(categories)
    .map((name) => `<button data-category="${name}" aria-selected="${name === "All"}" class="rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors hover:text-fg aria-selected:border-fg aria-selected:bg-fg aria-selected:text-canvas">${name}</button>`)
    .join("");

  chips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    category = button.dataset.category;
    $$("[data-category]", chips).forEach((item) => item.setAttribute("aria-selected", String(item === button)));
    render();
  });

  results.addEventListener("click", (event) => {
    const button = event.target.closest("[data-candidate]");
    if (button) show(button.dataset.candidate);
  });

  search.addEventListener("input", debounce(render, 60));
  $("#explorer-copy").addEventListener("click", () => copy(current, `Copied ${current}`));
  render();
}

export function initPalette() {
  const grid = $("#palette-grid");
  const modes = $("#palette-mode");
  if (!grid) return;
  let prefix = "bg";

  grid.innerHTML =
    `<div class="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] gap-1.5 pb-1 font-mono text-[10px] text-subtle"><span></span>${shadeScale.map((shade) => `<span class="text-center">${shade}</span>`).join("")}</div>` +
    paletteNames
      .map(
        (name) =>
          `<div class="grid grid-cols-[6rem_repeat(11,minmax(0,1fr))] items-center gap-1.5"><span class="text-xs font-medium capitalize text-muted">${name}</span>${shadeScale
            .map(
              (shade) =>
                `<button data-color="${name}-${shade}" data-hex="${palette[name][shade]}" class="group relative h-10 rounded-lg bg-${name}-${shade} ring-1 ring-inset ring-fg/5 transition-transform duration-200 hover:z-10 hover:scale-[1.18] hover:shadow-xl focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400" aria-label="${name} ${shade}"><span class="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-zinc-950 px-2 py-1 font-mono text-[10px] text-white shadow-lg group-hover:block">${palette[name][shade]}</span></button>`,
            )
            .join("")}</div>`,
      )
      .join("");

  grid.addEventListener("click", (event) => {
    const swatch = event.target.closest("[data-color]");
    if (!swatch) return;
    const value = prefix === "hex" ? swatch.dataset.hex : `${prefix}-${swatch.dataset.color}`;
    copy(value, `Copied ${value}`);
  });

  modes.addEventListener("click", (event) => {
    const button = event.target.closest("[data-prefix]");
    if (!button) return;
    prefix = button.dataset.prefix;
    $$("[data-prefix]", modes).forEach((item) => item.setAttribute("aria-selected", String(item === button)));
  });
}
