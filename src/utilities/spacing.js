import { result } from "../core/registry.js";
import { negate, spacing, spacingKeys } from "./helpers.js";

const sides = (prefix) => [
  [prefix, [prefix === "m" ? "margin" : "padding"]],
  [`${prefix}x`, ["left", "right"]],
  [`${prefix}y`, ["top", "bottom"]],
  [`${prefix}s`, ["inline-start"]],
  [`${prefix}e`, ["inline-end"]],
  [`${prefix}t`, ["top"]],
  [`${prefix}r`, ["right"]],
  [`${prefix}b`, ["bottom"]],
  [`${prefix}l`, ["left"]],
];

function registerBox(api, prefix, property, { negative, keywords }) {
  for (const [root, parts] of sides(prefix)) {
    api.functional(
      root,
      ({ value, negative: isNegative }, { theme }) => {
        let resolved = spacing(theme, value, { keywords });
        if (resolved === null) return null;
        if (isNegative) resolved = negate(resolved);
        if (root === prefix) return { [property]: resolved };
        return Object.fromEntries(parts.map((part) => [`${property}-${part}`, resolved]));
      },
      { negative, suggest: (theme) => [...spacingKeys(theme), ...Object.keys(keywords)] },
    );
  }
}

export function registerMargin(api) {
  registerBox(api, "m", "margin", { negative: true, keywords: { auto: "auto" } });
}

export function registerPadding(api) {
  registerBox(api, "p", "padding", { negative: false, keywords: {} });
}

export function registerGap(api) {
  for (const [root, property] of [
    ["gap", "gap"],
    ["gap-x", "column-gap"],
    ["gap-y", "row-gap"],
  ]) {
    api.functional(
      root,
      ({ value }, { theme }) => {
        const resolved = spacing(theme, value);
        return resolved === null ? null : { [property]: resolved };
      },
      { suggest: spacingKeys },
    );
  }

  const child = "& > :not([hidden]) ~ :not([hidden])";

  for (const [root, property] of [
    ["space-x", "margin-inline-start"],
    ["space-y", "margin-block-start"],
  ]) {
    api.functional(
      root,
      ({ value, negative }, { theme }) => {
        let resolved = spacing(theme, value);
        if (resolved === null) return null;
        if (negative) resolved = negate(resolved);
        return result({ rules: [{ selector: child, decls: { [property]: resolved } }] });
      },
      { negative: true, suggest: spacingKeys },
    );
  }
}
