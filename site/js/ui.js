import { $, $$, copy, escapeHtml } from "./utils.js";

export function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  $$(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${(index % 3) * 70}ms`;
    observer.observe(element);
  });
}

export function initCopyButtons() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-copy]");
    if (trigger) copy(trigger.dataset.copy);
  });
}

const sections = [
  ["Features", "#features", "Everything the engine can do"],
  ["Playground", "#playground", "Write markup and watch it compile"],
  ["Utility explorer", "#explorer", "Search every class and see its CSS"],
  ["Color palette", "#palette", "242 swatches, click to copy"],
  ["Showcase", "#showcase", "Components built with utilities"],
  ["Get started", "#install", "CDN, CLI, config and API"],
  ["FAQ", "#faq", "Common questions"],
  ["GitHub", "https://github.com/therajarshichakraborty/Mini-TailwindCSS", "Source code and issues"],
  ["npm", "https://www.npmjs.com/package/mini-tailwind-cli", "mini-tailwind-cli"],
];

export function initCommandPalette(engine) {
  const dialog = $("#command");
  const input = $("#command-input");
  const list = $("#command-results");
  if (!dialog) return;
  const utilities = engine.classList();
  let items = [];
  let active = 0;

  const render = () => {
    const query = input.value.trim().toLowerCase();
    const pages = sections
      .filter(([title, , description]) => !query || `${title} ${description}`.toLowerCase().includes(query))
      .map(([title, href, description]) => ({ type: "page", title, href, description }));
    let classes = query ? utilities.filter((name) => name.includes(query)).slice(0, 24) : utilities.filter((name) => /^(flex|grid|p-4|rounded-xl|shadow-lg|bg-sky-500|text-balance)$/.test(name));
    if (query && engine.isValid(query) && !classes.includes(query)) classes = [query, ...classes];
    items = [...pages, ...classes.map((name) => ({ type: "class", title: name, description: "" }))];
    active = Math.min(active, Math.max(items.length - 1, 0));

    list.innerHTML = items.length
      ? items
          .map((item, index) => {
            const css = item.type === "class" ? engine.generate([item.title], { preflight: false, minify: true }).replace(/^\*, ::before[^}]*\}/, "").replace(/^[^{]*\{([^}]*)\}.*$/s, "$1") : item.description;
            return `<li role="option" data-index="${index}" aria-selected="${index === active}" class="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 aria-selected:bg-fg/5">
              <span class="grid size-8 shrink-0 place-items-center rounded-lg border border-line font-mono text-[11px] text-subtle">${item.type === "page" ? "#" : "."}</span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm ${item.type === "class" ? "font-mono" : "font-medium"}">${escapeHtml(item.title)}</span>
                <span class="block truncate font-mono text-[11px] text-subtle">${escapeHtml(css)}</span>
              </span>
              <span class="font-mono text-[10px] text-subtle">${item.type === "page" ? "Jump" : "Copy"}</span>
            </li>`;
          })
          .join("")
      : `<li class="px-3 py-8 text-center text-sm text-subtle">No results for "${escapeHtml(query)}"</li>`;
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  };

  const open = () => {
    if (dialog.open) return;
    input.value = "";
    active = 0;
    render();
    dialog.showModal();
    input.focus();
  };

  const choose = (item) => {
    if (!item) return;
    dialog.close();
    if (item.type === "class") copy(item.title, `Copied ${item.title}`);
    else if (item.href.startsWith("#")) $(item.href)?.scrollIntoView({ behavior: "smooth" });
    else window.open(item.href, "_blank", "noopener");
  };

  $$("[data-command-open]").forEach((button) => button.addEventListener("click", open));
  document.addEventListener("keydown", (event) => {
    if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !/input|textarea/i.test(document.activeElement?.tagName ?? ""))) {
      event.preventDefault();
      open();
    }
  });
  input.addEventListener("input", () => {
    active = 0;
    render();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      active = (active + (event.key === "ArrowDown" ? 1 : -1) + items.length) % Math.max(items.length, 1);
      render();
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(items[active]);
    }
  });
  list.addEventListener("click", (event) => {
    const option = event.target.closest("[data-index]");
    if (option) choose(items[Number(option.dataset.index)]);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

export function initWordmark() {
  const mark = $("#wordmark");
  if (!mark) return;
  const layer = mark.lastElementChild;
  let frame = 0;
  mark.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = mark.getBoundingClientRect();
      layer.style.setProperty("--x", `${event.clientX - rect.left}px`);
      layer.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  });
}
