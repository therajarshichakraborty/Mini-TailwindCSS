import { lastTopLevelIndex, splitTopLevel } from "./escape.js";
import { decodeArbitrary } from "./values.js";

function isBracketed(value) {
  return value.startsWith("[") && value.endsWith("]");
}

function isParenthesized(value) {
  return value.startsWith("(") && value.endsWith(")");
}

export function parseValue(raw) {
  if (raw === null || raw === undefined || raw === "") return null;

  if (isBracketed(raw)) {
    const inner = raw.slice(1, -1);
    if (!inner) return null;
    return { raw, value: decodeArbitrary(inner), arbitrary: true };
  }

  if (isParenthesized(raw)) {
    const inner = raw.slice(1, -1);
    if (!inner.startsWith("--")) return null;
    return { raw, value: `var(${inner})`, arbitrary: true };
  }

  return { raw, value: raw, arbitrary: false };
}

function balanced(input) {
  let depth = 0;
  for (const char of input) {
    if (char === "[" || char === "(") depth++;
    else if (char === "]" || char === ")") depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

export function parseCandidate(raw, prefix = "") {
  if (!raw || raw.length > 400 || !balanced(raw)) return null;

  const segments = splitTopLevel(raw, ":");
  let utility = segments.pop();
  const variants = segments;

  if (!utility || variants.some((variant) => variant === "")) return null;

  let important = false;
  if (utility.startsWith("!")) {
    important = true;
    utility = utility.slice(1);
  } else if (utility.endsWith("!")) {
    important = true;
    utility = utility.slice(0, -1);
  }

  let negative = false;
  if (utility.startsWith("-") && !utility.startsWith("--")) {
    negative = true;
    utility = utility.slice(1);
  }

  if (prefix) {
    if (!utility.startsWith(prefix)) return null;
    utility = utility.slice(prefix.length);
  }

  if (!utility) return null;

  if (isBracketed(utility)) {
    const inner = utility.slice(1, -1);
    const colon = inner.indexOf(":");
    if (colon <= 0 || negative) return null;
    const property = inner.slice(0, colon);
    const value = decodeArbitrary(inner.slice(colon + 1));
    if (!/^(--[\w-]+|-?[a-z][a-z-]*)$/.test(property) || !value) return null;
    return {
      raw,
      variants,
      important,
      negative,
      kind: "arbitrary",
      property,
      value,
    };
  }

  let modifier = null;
  let base = utility;
  const slash = lastTopLevelIndex(utility, "/");
  if (slash > 0 && slash < utility.length - 1) {
    modifier = parseValue(utility.slice(slash + 1));
    base = utility.slice(0, slash);
    if (!modifier) return null;
  }

  return {
    raw,
    variants,
    important,
    negative,
    kind: "utility",
    utility,
    base,
    modifier,
  };
}

export function rootCandidates(base) {
  const results = [];
  if (base.includes("[") || base.includes("(")) {
    const bracket = Math.min(
      ...[base.indexOf("-["), base.indexOf("-(")].filter((index) => index > 0),
    );
    if (Number.isFinite(bracket) && bracket > 0) {
      results.push([base.slice(0, bracket), base.slice(bracket + 1)]);
      return results;
    }
  }

  for (let index = base.length - 1; index > 0; index--) {
    if (base[index] === "-") {
      results.push([base.slice(0, index), base.slice(index + 1)]);
    }
  }

  return results;
}

export function extractCandidates(content) {
  const tokens = new Set();
  const pattern = /[^\s"'`<>\\]+/g;
  let match;

  while ((match = pattern.exec(content))) {
    let token = match[0];
    token = token.replace(/^[({,;=]+/, "").replace(/[,;}{]+$/, "");
    while (token.endsWith(")") && !balanced(token)) token = token.slice(0, -1);
    while (token.endsWith("]") && !balanced(token)) token = token.slice(0, -1);
    if (token.endsWith(".") && !token.includes("[")) token = token.slice(0, -1);
    if (token.length > 1 && token.length < 400 && /[a-z@!\[-]/i.test(token[0])) {
      tokens.add(token);
      if (token.startsWith("class=")) tokens.add(token.slice(6));
      if (token.startsWith("className=")) tokens.add(token.slice(10));
    }
  }

  return tokens;
}
