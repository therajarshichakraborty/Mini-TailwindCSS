import { splitTopLevel } from "./escape.js";
import { decodeArbitrary } from "./values.js";

const pseudoElements = [
  ["before", "&::before", true],
  ["after", "&::after", true],
  ["placeholder", "&::placeholder"],
  ["file", "&::file-selector-button"],
  ["marker", "& *::marker, &::marker"],
  ["selection", "& *::selection, &::selection"],
  ["first-line", "&::first-line"],
  ["first-letter", "&::first-letter"],
  ["backdrop", "&::backdrop"],
];

const pseudoClasses = [
  ["first", "&:first-child"],
  ["last", "&:last-child"],
  ["only", "&:only-child"],
  ["odd", "&:nth-child(odd)"],
  ["even", "&:nth-child(even)"],
  ["first-of-type", "&:first-of-type"],
  ["last-of-type", "&:last-of-type"],
  ["only-of-type", "&:only-of-type"],
  ["visited", "&:visited"],
  ["target", "&:target"],
  ["open", "&:is([open], :popover-open, :open)"],
  ["default", "&:default"],
  ["checked", "&:checked"],
  ["indeterminate", "&:indeterminate"],
  ["placeholder-shown", "&:placeholder-shown"],
  ["autofill", "&:autofill"],
  ["optional", "&:optional"],
  ["required", "&:required"],
  ["valid", "&:valid"],
  ["invalid", "&:invalid"],
  ["user-valid", "&:user-valid"],
  ["user-invalid", "&:user-invalid"],
  ["in-range", "&:in-range"],
  ["out-of-range", "&:out-of-range"],
  ["read-only", "&:read-only"],
  ["empty", "&:empty"],
  ["focus-within", "&:focus-within"],
  ["hover", "&:hover"],
  ["focus", "&:focus"],
  ["focus-visible", "&:focus-visible"],
  ["active", "&:active"],
  ["enabled", "&:enabled"],
  ["disabled", "&:disabled"],
  ["inert", "&:is([inert], [inert] *)"],
];

const mediaVariants = [
  ["motion-safe", "@media (prefers-reduced-motion: no-preference)"],
  ["motion-reduce", "@media (prefers-reduced-motion: reduce)"],
  ["contrast-more", "@media (prefers-contrast: more)"],
  ["contrast-less", "@media (prefers-contrast: less)"],
  ["forced-colors", "@media (forced-colors: active)"],
  ["inverted-colors", "@media (inverted-colors: inverted)"],
  ["pointer-fine", "@media (pointer: fine)"],
  ["pointer-coarse", "@media (pointer: coarse)"],
  ["any-pointer-fine", "@media (any-pointer: fine)"],
  ["any-pointer-coarse", "@media (any-pointer: coarse)"],
  ["portrait", "@media (orientation: portrait)"],
  ["landscape", "@media (orientation: landscape)"],
  ["print", "@media print"],
  ["noscript", "@media (scripting: none)"],
];

export function toPixels(value) {
  const match = /^(-?[\d.]+)(px|rem|em)?$/.exec(String(value).trim());
  if (!match) return null;
  const number = Number(match[1]);
  return match[2] === "rem" || match[2] === "em" ? number * 16 : number;
}

function isBracketed(value) {
  return value.startsWith("[") && value.endsWith("]");
}

function quoteAttribute(value) {
  const index = value.indexOf("=");
  if (index === -1) return value;
  const name = value.slice(0, index);
  let attribute = value.slice(index + 1).trim();
  if (!/^["']/.test(attribute)) {
    const flag = /\s+[is]$/i.exec(attribute);
    if (flag) attribute = attribute.slice(0, flag.index);
    attribute = `"${attribute.replace(/"/g, '\\"')}"${flag ? flag[0] : ""}`;
  }
  return `${name}=${attribute}`;
}

export function createVariants(config) {
  const { theme, darkMode, prefix } = config;
  const fixed = new Map();
  let order = 0;

  const add = (name, definition) => {
    fixed.set(name, { name, order: order++, ...definition });
  };

  for (const [name, selector, content] of pseudoElements) {
    add(name, {
      selector,
      decls: content ? { content: "var(--mt-content)" } : null,
      uses: content ? ["content"] : [],
    });
  }

  for (const [name, selector] of pseudoClasses) add(name, { selector });

  const familyOrder = {
    in: order++,
    has: order++,
    group: order++,
    peer: order++,
    not: order++,
    aria: order++,
    data: order++,
    nth: order++,
    children: order++,
    arbitrary: order++,
  };

  add("*", { selector: ":is(& > *)" });
  add("**", { selector: ":is(& *)" });

  add("ltr", { selector: '&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *)' });
  add("rtl", { selector: '&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *)' });

  for (const [name, at] of mediaVariants) add(name, { at });
  familyOrder.supports = order++;
  add("starting", { at: "@starting-style" });

  const darkConfig = Array.isArray(darkMode) ? darkMode : [darkMode];
  if (darkConfig[0] === "media") {
    add("dark", { at: "@media (prefers-color-scheme: dark)" });
  } else {
    const target = darkConfig[1] ?? ".dark";
    add("dark", { selector: `&:where(${target}, ${target} *)` });
  }

  const screens = Object.entries(theme.screens)
    .map(([name, value]) => [name, typeof value === "string" ? value : value?.min ?? null])
    .filter(([, value]) => value)
    .sort((a, b) => (toPixels(a[1]) ?? 0) - (toPixels(b[1]) ?? 0));

  familyOrder.maxScreen = order++;
  familyOrder.maxArbitrary = order++;

  for (const [name, value] of [...screens].reverse()) {
    add(`max-${name}`, {
      at: `@media not all and (min-width: ${value})`,
      rank: 500000 - (toPixels(value) ?? 0),
    });
  }

  familyOrder.minArbitrary = order++;

  for (const [name, value] of screens) {
    add(name, { at: `@media (min-width: ${value})`, rank: 1000000 + (toPixels(value) ?? 0) });
  }

  familyOrder.container = order++;

  const groupClass = `.${prefix}group`;
  const peerClass = `.${prefix}peer`;
  const cache = new Map();

  function arbitrarySelector(raw) {
    const value = decodeArbitrary(raw.slice(1, -1));
    if (!value) return null;
    if (value.includes("&")) return value;
    if (/^[:.[#]/.test(value)) return `&${value}`;
    return `& ${value}`;
  }

  function selectorOf(name) {
    const variant = resolve(name);
    if (!variant || !variant.selector || variant.at) return null;
    return variant.selector;
  }

  function scoped(rest, scope, combinator, family) {
    let groupName = null;
    let body = rest;
    const slash = body.lastIndexOf("/");
    if (slash > 0 && !body.slice(slash).includes("]")) {
      groupName = body.slice(slash + 1);
      body = body.slice(0, slash);
    }

    const scopeClass = groupName ? `${scope}\\/${groupName}` : scope;
    const inner = isBracketed(body) ? arbitrarySelector(body) : selectorOf(body);
    if (!inner || splitTopLevel(inner, ",").length > 1 || inner.includes("::")) return null;
    const target = inner.replace(/&/g, scopeClass);
    return {
      selector: combinator === " " ? `:where(${target}) &` : `:where(${target}) ~ &`,
      order: familyOrder[family],
    };
  }

  function dynamic(name) {
    if (isBracketed(name)) {
      const value = decodeArbitrary(name.slice(1, -1));
      if (value.startsWith("@")) {
        return { at: value.replace(/^@(\w+)\(/, "@$1 ("), order: familyOrder.arbitrary };
      }
      const selector = arbitrarySelector(name);
      return selector ? { selector, order: familyOrder.arbitrary } : null;
    }

    if (name.startsWith("group-")) return scoped(name.slice(6), groupClass, " ", "group");
    if (name.startsWith("peer-")) return scoped(name.slice(5), peerClass, "~", "peer");

    if (name.startsWith("in-")) {
      const rest = name.slice(3);
      const inner = isBracketed(rest) ? arbitrarySelector(rest) : selectorOf(rest);
      if (!inner || inner.includes("::")) return null;
      return { selector: `:where(${inner.replace(/&/g, "*")}) &`, order: familyOrder.in };
    }

    if (name.startsWith("has-")) {
      const rest = name.slice(4);
      if (isBracketed(rest)) return { selector: `&:has(${decodeArbitrary(rest.slice(1, -1))})`, order: familyOrder.has };
      const inner = selectorOf(rest);
      if (!inner || inner.includes("::")) return null;
      return { selector: `&:has(${inner.replace(/&/g, "*")})`, order: familyOrder.has };
    }

    if (name.startsWith("not-")) {
      const rest = name.slice(4);
      if (isBracketed(rest)) return { selector: `&:not(${decodeArbitrary(rest.slice(1, -1))})`, order: familyOrder.not };
      const inner = selectorOf(rest);
      if (!inner || !inner.startsWith("&") || inner.includes("::")) return null;
      return { selector: `&:not(${inner.slice(1)})`, order: familyOrder.not };
    }

    if (name.startsWith("aria-")) {
      const rest = name.slice(5);
      const attribute = isBracketed(rest) ? `aria-${quoteAttribute(decodeArbitrary(rest.slice(1, -1)))}` : `aria-${rest}="true"`;
      return { selector: `&[${attribute}]`, order: familyOrder.aria };
    }

    if (name.startsWith("data-")) {
      const rest = name.slice(5);
      const attribute = isBracketed(rest) ? `data-${quoteAttribute(decodeArbitrary(rest.slice(1, -1)))}` : `data-${rest}`;
      return { selector: `&[${attribute}]`, order: familyOrder.data };
    }

    const nth = /^(nth-last-of-type|nth-of-type|nth-last|nth)-(.+)$/.exec(name);
    if (nth) {
      const pseudo = { nth: "nth-child", "nth-last": "nth-last-child", "nth-of-type": "nth-of-type", "nth-last-of-type": "nth-last-of-type" }[nth[1]];
      const value = isBracketed(nth[2]) ? decodeArbitrary(nth[2].slice(1, -1)) : /^\d+$/.test(nth[2]) ? nth[2] : null;
      return value ? { selector: `&:${pseudo}(${value})`, order: familyOrder.nth } : null;
    }

    if (name.startsWith("supports-")) {
      const rest = name.slice(9);
      const value = isBracketed(rest) ? decodeArbitrary(rest.slice(1, -1)) : rest;
      const query = value.includes(":") || /^(selector|font-)/.test(value) ? value : `${value}: var(--mt)`;
      return { at: `@supports ${query.startsWith("selector(") ? query : `(${query})`}`, order: familyOrder.supports };
    }

    const minMax = /^(min|max)-\[(.+)\]$/.exec(name);
    if (minMax) {
      const value = decodeArbitrary(minMax[2]);
      const pixels = toPixels(value) ?? 0;
      return minMax[1] === "min"
        ? { at: `@media (min-width: ${value})`, order: familyOrder.minArbitrary, rank: 1000000 + pixels }
        : { at: `@media not all and (min-width: ${value})`, order: familyOrder.maxArbitrary, rank: 500000 - pixels };
    }

    if (name.startsWith("@")) {
      let body = name.slice(1);
      let containerName = "";
      const slash = body.lastIndexOf("/");
      if (slash > 0 && !body.slice(slash).includes("]")) {
        containerName = `${body.slice(slash + 1)} `;
        body = body.slice(0, slash);
      }
      const isMax = body.startsWith("max-");
      if (isMax) body = body.slice(4);
      const size = isBracketed(body) ? decodeArbitrary(body.slice(1, -1)) : theme.containers?.[body];
      if (!size) return null;
      const pixels = toPixels(size) ?? 0;
      return {
        at: isMax
          ? `@container ${containerName}not (min-width: ${size})`
          : `@container ${containerName}(min-width: ${size})`,
        order: familyOrder.container,
        rank: isMax ? 2000000 - pixels : 3000000 + pixels,
      };
    }

    return null;
  }

  function resolve(name) {
    if (cache.has(name)) return cache.get(name);
    const variant = fixed.get(name) ?? dynamic(name);
    cache.set(name, variant ?? null);
    return variant ?? null;
  }

  return {
    resolve,
    names: () => [...fixed.keys()],
  };
}
