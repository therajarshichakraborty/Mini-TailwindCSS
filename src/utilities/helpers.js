import {
  formatNumber,
  isColor,
  isFraction,
  isImage,
  isLength,
  isNumber,
  isPercentage,
  isPositiveInteger,
  parseAlpha,
  splitTypeHint,
  withAlpha,
} from "../core/values.js";

export function negate(value) {
  if (value === "0" || value === "0px" || value === "auto") return value;
  if (/^-?[\d.]/.test(value) && !/\s/.test(value)) {
    return value.startsWith("-") ? value.slice(1) : `-${value}`;
  }
  return `calc(${value} * -1)`;
}

export function fromScale(scale, value) {
  if (!value) return scale.DEFAULT ?? null;
  if (value.arbitrary) return value.value;
  const found = scale[value.value];
  return found === undefined ? null : found;
}

export function spacing(theme, value, { fractions = false, keywords = {} } = {}) {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  const raw = value.value;
  if (keywords[raw] !== undefined) return keywords[raw];
  if (theme.spacing[raw] !== undefined) return theme.spacing[raw];
  if (isNumber(raw) && Number(raw) >= 0 && Number.isInteger(Number(raw) * 4)) {
    return `${formatNumber(Number(raw) * 0.25)}rem`;
  }
  if (fractions && isFraction(raw)) {
    const [top, bottom] = raw.split("/").map(Number);
    if (bottom === 0) return null;
    return `${formatNumber((top / bottom) * 100)}%`;
  }
  return null;
}

export function fraction(value, modifier) {
  if (!value || value.arbitrary || !modifier || modifier.arbitrary) return null;
  const combined = `${value.value}/${modifier.value}`;
  if (!isFraction(combined)) return null;
  const [top, bottom] = combined.split("/").map(Number);
  if (bottom === 0) return null;
  return `${formatNumber((top / bottom) * 100)}%`;
}

export function resolveColor(ctx, value, modifier, { strict = true } = {}) {
  if (!value) return null;
  let color = null;

  if (value.arbitrary) {
    const { hint, value: inner } = splitTypeHint(value.value);
    if (hint && hint !== "color") return null;
    if (hint === "color" || isColor(inner) || (!strict && !isLength(inner) && !isNumber(inner))) {
      color = inner;
    } else if (/^var\(/.test(inner) && !strict) {
      color = inner;
    } else {
      return null;
    }
  } else {
    color = ctx.colors[value.value] ?? null;
  }

  if (color === null || color === undefined) return null;
  if (!modifier) return color;
  const alpha = parseAlpha(modifier);
  if (alpha === null) return null;
  return withAlpha(color, alpha);
}

export function arbitraryOfType(value, type) {
  if (!value?.arbitrary) return null;
  const { hint, value: inner } = splitTypeHint(value.value);
  if (hint) {
    const aliases = { size: "length", percentage: "length", "line-width": "length", "absolute-size": "length", "relative-size": "length", url: "image", integer: "number", "family-name": "family" };
    const normalized = aliases[hint] ?? hint;
    return normalized === type || hint === type ? inner : null;
  }
  if (type === "color") return isColor(inner) ? inner : null;
  if (type === "length") return isLength(inner) || isPercentage(inner) ? inner : null;
  if (type === "image") return isImage(inner) ? inner : null;
  if (type === "number") return isNumber(inner) ? inner : null;
  return inner;
}

export function integer(value) {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  return isPositiveInteger(value.value) ? value.value : null;
}

export function number(value) {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  return isNumber(value.value) ? value.value : null;
}

export const keysOf = (scale) => Object.keys(scale ?? {});
export const spacingKeys = (theme) => keysOf(theme.spacing);
export const colorKeys = (_, ctx) => keysOf(ctx?.colors);
