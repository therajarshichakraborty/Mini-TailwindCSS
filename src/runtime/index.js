import { createEngine } from "../core/engine.js";
import { version } from "../version.js";

const CUSTOM_STYLE = 'style[type="text/mini-tailwind"]';

function readScriptOptions() {
  const script = typeof document !== "undefined" ? document.currentScript : null;
  if (!script?.dataset) return {};
  const options = {};
  if (script.dataset.preflight === "false") options.preflight = false;
  if (script.dataset.darkMode) options.darkMode = script.dataset.darkMode;
  if (script.dataset.prefix) options.prefix = script.dataset.prefix;
  return options;
}

function readConfigScript() {
  const node = document.querySelector('script[type="mini-tailwind/config"], script[type="application/mini-tailwind+json"]');
  if (!node) return null;
  try {
    return JSON.parse(node.textContent);
  } catch (error) {
    console.error("[mini-tailwind] invalid JSON config", error);
    return null;
  }
}

export function createRuntime(initialConfig = {}) {
  let userConfig = initialConfig;
  let engine = createEngine(userConfig);
  const seen = new Set();
  const valid = new Set();
  const customSheets = new Set();
  const listeners = new Set();
  let dirty = false;
  let stats = { classes: 0, rules: 0, duration: 0, builds: 0 };

  const style = document.createElement("style");
  style.setAttribute("data-mini-tailwind", version);
  (document.head ?? document.documentElement).append(style);

  function track(token) {
    if (seen.has(token)) return;
    seen.add(token);
    if (engine.isValid(token)) {
      valid.add(token);
      dirty = true;
    }
  }

  function trackElement(element) {
    if (element.matches?.(CUSTOM_STYLE)) {
      customSheets.add(element);
      dirty = true;
    }
    const value = element.getAttribute?.("class");
    if (!value) return;
    for (const token of value.split(/\s+/)) if (token) track(token);
  }

  function scan(root) {
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) trackElement(root);
    for (const element of root.querySelectorAll?.(`[class], ${CUSTOM_STYLE}`) ?? []) trackElement(element);
  }

  function build() {
    const start = performance.now();
    const generated = engine.generate(valid, { minify: true, detailed: true });
    let css = generated.css;
    for (const sheet of customSheets) {
      css += engine.processCss(sheet.textContent, valid, { minify: true, preflight: false });
    }
    if (style.textContent !== css) style.textContent = css;
    dirty = false;
    stats = {
      classes: valid.size,
      rules: generated.ruleCount,
      duration: performance.now() - start,
      builds: stats.builds + 1,
      initialDuration: stats.initialDuration ?? performance.now() - start,
      bytes: css.length,
    };
    for (const listener of listeners) listener(stats);
    if (!document.documentElement.hasAttribute("data-mini-tailwind-ready")) {
      document.documentElement.setAttribute("data-mini-tailwind-ready", "");
    }
  }

  function flush() {
    if (dirty) build();
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes") trackElement(record.target);
      else if (record.type === "characterData") {
        const parent = record.target.parentElement;
        if (parent?.matches(CUSTOM_STYLE)) dirty = true;
      } else {
        for (const node of record.addedNodes) {
          scan(node);
          if (node.parentElement?.matches?.(CUSTOM_STYLE)) dirty = true;
        }
      }
    }
    flush();
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["class"],
    characterData: true,
  });

  scan(document);
  build();

  return {
    version,
    get config() {
      return userConfig;
    },
    set config(next) {
      userConfig = next ?? {};
      engine = createEngine(userConfig);
      valid.clear();
      const tokens = [...seen];
      seen.clear();
      for (const token of tokens) track(token);
      build();
    },
    get engine() {
      return engine;
    },
    get stats() {
      return stats;
    },
    refresh() {
      scan(document);
      build();
    },
    generate: (classes, options) => engine.generate(classes, options),
    compile: (candidate) => engine.compile(candidate),
    classList: () => engine.classList(),
    onBuild(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    destroy() {
      observer.disconnect();
      style.remove();
      listeners.clear();
    },
  };
}

if (typeof window !== "undefined" && typeof document !== "undefined" && !window.miniTailwind?.version) {
  const preset = window.miniTailwind ?? {};
  const config = {
    ...readScriptOptions(),
    ...(window.miniTailwindConfig ?? {}),
    ...(readConfigScript() ?? {}),
    ...(preset.config ?? {}),
  };
  window.miniTailwind = createRuntime(config);
}
