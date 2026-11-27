import { flattenColors, resolveConfig } from "./config.js";
import { escapeClassName } from "./escape.js";
import { parseCandidate, parseValue, rootCandidates, extractCandidates } from "./parser.js";
import { baseVariables, preflight } from "./preflight.js";
import { UtilityResult } from "./registry.js";
import { createVariants, toPixels } from "./variants.js";
import { createUtilities } from "../utilities/index.js";

function normalizeResult(output) {
  if (!output) return null;
  if (output instanceof UtilityResult) {
    const rules = [];
    if (output.decls && Object.keys(output.decls).length) rules.push({ selector: "&", at: [], decls: output.decls });
    for (const rule of output.rules) rules.push({ selector: rule.selector ?? "&", at: rule.at ?? [], decls: rule.decls });
    if (!rules.length) return null;
    return { rules, uses: output.uses, globals: output.globals };
  }
  if (typeof output === "object" && Object.keys(output).length) {
    return { rules: [{ selector: "&", at: [], decls: output }], uses: [], globals: [] };
  }
  return null;
}

function atRank(at) {
  const match = /min-width:\s*([^)]+)\)/.exec(at);
  if (!match) return 0;
  const pixels = toPixels(match[1]) ?? 0;
  if (at.startsWith("@container")) return at.includes("not") ? 2000000 - pixels : 3000000 + pixels;
  return at.includes("not all") ? 500000 - pixels : 1000000 + pixels;
}

function compareRules(a, b) {
  if (a.rank !== b.rank) return a.rank - b.rank;
  if (a.mask !== b.mask) return a.mask < b.mask ? -1 : 1;
  if (a.order !== b.order) return a.order - b.order;
  if (a.raw !== b.raw) return a.raw < b.raw ? -1 : 1;
  return a.index - b.index;
}

function formatDecls(decls, minify, indent) {
  if (minify) return decls.map(([property, value]) => `${property}:${value}`).join(";");
  return decls.map(([property, value]) => `${indent}${property}: ${value};`).join("\n");
}

function formatBlock(selector, decls, minify, depth = 0) {
  const pad = "  ".repeat(depth);
  if (minify) return `${selector}{${formatDecls(decls, true)}}`;
  return `${pad}${selector} {\n${formatDecls(decls, false, `${pad}  `)}\n${pad}}`;
}

function formatKeyframes(name, frames, minify) {
  const steps = Object.entries(frames).map(([step, decls]) => formatBlock(step, Object.entries(decls), minify, minify ? 0 : 1));
  return minify ? `@keyframes ${name}{${steps.join("")}}` : `@keyframes ${name} {\n${steps.join("\n")}\n}`;
}

export function createEngine(userConfig = {}) {
  const config = resolveConfig(userConfig);
  const { theme } = config;
  const utilities = createUtilities(userConfig.plugins ?? []);
  const variants = createVariants(config);
  const colors = flattenColors(theme.colors);
  const context = { theme, colors, config };
  const cache = new Map();

  function runHandlers(entries, input) {
    for (const entry of entries) {
      if (input.negative && !entry.negative) continue;
      const output = normalizeResult(entry.handler(input, context));
      if (!output) continue;
      if (input.modifier && !entry.modifiers) {
        const withoutModifier = normalizeResult(entry.handler({ ...input, modifier: null }, context));
        if (withoutModifier && JSON.stringify(withoutModifier.rules) === JSON.stringify(output.rules)) continue;
      }
      return { ...output, order: entry.order };
    }
    return null;
  }

  function resolveUtility(parsed) {
    if (parsed.kind === "arbitrary") {
      return { rules: [{ selector: "&", at: [], decls: { [parsed.property]: parsed.value } }], uses: [], globals: [], order: utilities.size };
    }

    const { base, modifier, negative } = parsed;

    if (!modifier && !negative) {
      const entry = utilities.getStatic(base);
      if (entry) {
        return { rules: [{ selector: "&", at: [], decls: entry.decls }], uses: entry.uses ?? [], globals: [], order: entry.order };
      }
    }

    const bare = utilities.getFunctional(base);
    if (bare) {
      const found = runHandlers(bare, { value: null, modifier, negative, candidate: parsed.raw });
      if (found) return found;
    }

    for (const [root, rawValue] of rootCandidates(base)) {
      const entries = utilities.getFunctional(root);
      if (!entries) continue;
      const value = parseValue(rawValue);
      if (!value) continue;
      const found = runHandlers(entries, { value, modifier, negative, candidate: parsed.raw });
      if (found) return found;
    }

    return null;
  }

  function compile(raw, { selector: selectorOverride = null } = {}) {
    if (!selectorOverride && cache.has(raw)) return cache.get(raw);
    const compiled = compileUncached(raw, selectorOverride);
    if (!selectorOverride) cache.set(raw, compiled);
    return compiled;
  }

  function compileUncached(raw, selectorOverride) {
    if (config.blocklist.has(raw)) return null;
    const parsed = parseCandidate(raw, config.prefix);
    if (!parsed) return null;

    const resolvedVariants = [];
    for (const name of parsed.variants) {
      const variant = variants.resolve(name);
      if (!variant) return null;
      resolvedVariants.push(variant);
    }

    const utility = resolveUtility(parsed);
    if (!utility) return null;

    let subject = selectorOverride ?? `.${escapeClassName(raw)}`;
    const variantAts = [];
    const variantDecls = {};
    const uses = new Set(utility.uses);
    let mask = 0n;
    let rank = 0;

    for (const variant of resolvedVariants) {
      if (variant.selector) subject = variant.selector.replaceAll("&", subject);
      if (variant.at) variantAts.push(variant.at);
      if (variant.decls) Object.assign(variantDecls, variant.decls);
      for (const name of variant.uses ?? []) uses.add(name);
      mask |= 1n << BigInt(variant.order);
      rank += variant.rank ?? 0;
    }

    if (typeof config.important === "string" && !selectorOverride) {
      subject = `${config.important} ${subject}`;
    }

    const important = parsed.important || config.important === true;

    const rules = utility.rules.map((rule, index) => {
      let decls = Object.entries({ ...(index === 0 ? variantDecls : {}), ...rule.decls });
      if (important) decls = decls.map(([property, value]) => [property, `${value} !important`]);
      const at = [...variantAts, ...rule.at];
      return {
        raw,
        index,
        selector: rule.selector.replaceAll("&", subject),
        at,
        decls,
        mask,
        rank: rank + rule.at.reduce((total, entry) => total + atRank(entry), 0),
        order: utility.order,
      };
    });

    return { raw, rules, uses, globals: utility.globals };
  }

  function collect(candidates) {
    const matched = [];
    const rules = [];
    const uses = new Set();
    const keyframes = new Map();

    for (const candidate of new Set([...config.safelist, ...candidates])) {
      const compiled = compile(candidate);
      if (!compiled) continue;
      matched.push(candidate);
      rules.push(...compiled.rules);
      for (const name of compiled.uses) uses.add(name);
      for (const global of compiled.globals) keyframes.set(global.name, global.frames);
    }

    rules.sort(compareRules);
    return { matched, rules, uses, keyframes };
  }

  function stringifyRules(rules, minify) {
    const output = [];
    let index = 0;

    while (index < rules.length) {
      const rule = rules[index];
      if (!rule.at.length) {
        output.push(formatBlock(rule.selector, rule.decls, minify));
        index++;
        continue;
      }

      const key = rule.at.join("\u0000");
      const group = [];
      while (index < rules.length && rules[index].at.join("\u0000") === key) {
        group.push(rules[index]);
        index++;
      }

      let body = group.map((entry) => formatBlock(entry.selector, entry.decls, minify, minify ? 0 : rule.at.length)).join(minify ? "" : "\n");
      for (let depth = rule.at.length - 1; depth >= 0; depth--) {
        const pad = minify ? "" : "  ".repeat(depth);
        body = minify ? `${rule.at[depth]}{${body}}` : `${pad}${rule.at[depth]} {\n${body}\n${pad}}`;
      }
      output.push(body);
    }

    return output.join(minify ? "" : "\n");
  }

  function stringifyBase(uses, minify, includePreflight) {
    const parts = [];
    const variables = {};
    for (const name of uses) Object.assign(variables, baseVariables[name] ?? {});
    if (Object.keys(variables).length) {
      parts.push(formatBlock("*, ::before, ::after, ::backdrop", Object.entries(variables), minify));
    }
    if (uses.has("content") && !includePreflight) {
      parts.push(formatBlock("::before, ::after", [["--mt-content", "''"]], minify));
    }
    return parts.join(minify ? "" : "\n");
  }

  function generate(candidates, options = {}) {
    const minify = options.minify ?? config.minify;
    const includePreflight = options.preflight ?? config.preflight;
    const { matched, rules, uses, keyframes } = collect(candidates);
    const sections = [];

    if (includePreflight) sections.push(preflight(theme));
    const base = stringifyBase(uses, minify, includePreflight);
    if (base) sections.push(base);
    if (rules.length) sections.push(stringifyRules(rules, minify));
    for (const [name, frames] of keyframes) sections.push(formatKeyframes(name, frames, minify));

    const css = sections.join(minify ? "" : "\n\n");
    return options.detailed ? { css, matched, ruleCount: rules.length } : css;
  }

  function applyTo(selector, classes, minify = false) {
    const inline = [];
    const extra = [];
    const uses = new Set();

    for (const raw of classes.split(/\s+/).filter(Boolean)) {
      const compiled = compile(raw, { selector });
      if (!compiled) throw new Error(`mini-tailwind: cannot @apply unknown utility "${raw}"`);
      for (const name of compiled.uses) uses.add(name);
      for (const rule of compiled.rules) {
        if (rule.selector === selector && !rule.at.length) inline.push(...rule.decls);
        else extra.push(rule);
      }
    }

    return { inline, extra: stringifyRules(extra.sort(compareRules), minify), uses };
  }

  function resolveThemePath(path) {
    const segments = path.trim().replace(/^['"]|['"]$/g, "").split(/[.]/);
    let value = theme;
    for (let index = 0; index < segments.length; index++) {
      if (value === undefined || value === null) return undefined;
      let segment = segments[index];
      while (value[segment] === undefined && index + 1 < segments.length && value[`${segment}.${segments[index + 1]}`] !== undefined) {
        segment = `${segment}.${segments[++index]}`;
      }
      value = value[segment];
    }
    if (Array.isArray(value)) return value[0];
    if (value && typeof value === "object") return value.DEFAULT;
    return value;
  }

  function processCss(input, candidates = [], options = {}) {
    const minify = options.minify ?? config.minify;
    let css = input.replace(/theme\(([^)]+)\)/g, (match, path) => resolveThemePath(path) ?? match);
    const extraUses = new Set();

    let output = "";
    const stack = [];
    let cursor = 0;
    let index = 0;

    while (index < css.length) {
      const char = css[index];
      if (css.startsWith("/*", index)) {
        const end = css.indexOf("*/", index + 2);
        index = end === -1 ? css.length : end + 2;
        continue;
      }
      if (char === "{") {
        const header = css.slice(cursor, index).split(/[;}]/).pop().trim();
        stack.push({ header, pending: [] });
      } else if (char === "}") {
        const frame = stack.pop();
        if (frame?.pending.length) {
          output += css.slice(cursor, index + 1) + (minify ? "" : "\n") + frame.pending.join(minify ? "" : "\n");
          cursor = index + 1;
        }
      } else if (css.startsWith("@apply", index)) {
        const end = css.indexOf(";", index);
        const stop = end === -1 ? css.indexOf("}", index) : end;
        const classes = css.slice(index + 6, stop).replace(/!important/, "").trim();
        const frame = stack[stack.length - 1];
        if (!frame) throw new Error("mini-tailwind: @apply must be used inside a rule");
        const applied = applyTo(frame.header, classes, minify);
        for (const name of applied.uses) extraUses.add(name);
        output += css.slice(cursor, index) + applied.inline.map(([property, value]) => `${property}: ${value}`).join("; ");
        if (applied.extra) frame.pending.push(applied.extra);
        cursor = end === -1 ? stop : end;
        index = cursor;
        continue;
      }
      index++;
    }

    output += css.slice(cursor);

    const allCandidates = [...candidates];
    const { uses } = collect(allCandidates);
    for (const name of extraUses) uses.add(name);
    const includePreflight = options.preflight ?? config.preflight;

    const directive = /@tailwind\s+(base|components|utilities|variants)\s*;|@import\s+["']tailwindcss["']\s*;|@mini-tailwind\s+(base|utilities)\s*;/g;
    const hasDirective = directive.test(output);
    directive.lastIndex = 0;

    const utilitiesCss = () => {
      const { rules, keyframes } = collect(allCandidates);
      const sections = [];
      const base = stringifyBase(uses, minify, includePreflight);
      if (base) sections.push(base);
      if (rules.length) sections.push(stringifyRules(rules, minify));
      for (const [name, frames] of keyframes) sections.push(formatKeyframes(name, frames, minify));
      return sections.join(minify ? "" : "\n\n");
    };

    if (!hasDirective) return output;

    return output.replace(directive, (match, tailwindLayer, ownLayer) => {
      const layer = tailwindLayer ?? ownLayer ?? "all";
      if (layer === "base") return includePreflight ? preflight(theme) : "";
      if (layer === "utilities") return utilitiesCss();
      if (layer === "all") return [includePreflight ? preflight(theme) : "", utilitiesCss()].filter(Boolean).join(minify ? "" : "\n\n");
      return "";
    });
  }

  return {
    config,
    theme,
    colors,
    compile: (raw) => compile(raw),
    generate,
    processCss,
    extract: extractCandidates,
    classList: () => utilities.classList(theme, context),
    variantNames: () => variants.names(),
    isValid: (raw) => Boolean(compile(raw)),
    get cacheSize() {
      return cache.size;
    },
  };
}

