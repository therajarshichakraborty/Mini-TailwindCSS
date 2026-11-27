import { result } from "../core/registry.js";
import { isLength, isNumber, splitTypeHint } from "../core/values.js";
import { arbitraryOfType, colorKeys, fromScale, negate, resolveColor, spacing, spacingKeys } from "./helpers.js";

export function registerTextLayout(api) {
  api.static("truncate", { overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" });
  api.statics("text", "text-overflow", { ellipsis: "ellipsis", clip: "clip" });
  api.statics("hyphens", "hyphens", { none: "none", manual: "manual", auto: "auto" });
  api.statics("whitespace", "white-space", {
    normal: "normal",
    nowrap: "nowrap",
    pre: "pre",
    "pre-line": "pre-line",
    "pre-wrap": "pre-wrap",
    "break-spaces": "break-spaces",
  });
  api.statics("text", "text-wrap", { wrap: "wrap", nowrap: "nowrap", balance: "balance", pretty: "pretty" });
  api.static("break-normal", { "overflow-wrap": "normal", "word-break": "normal" });
  api.static("break-words", { "overflow-wrap": "break-word" });
  api.static("break-all", { "word-break": "break-all" });
  api.static("break-keep", { "word-break": "keep-all" });
  api.statics("wrap", "overflow-wrap", { "break-word": "break-word", anywhere: "anywhere", normal: "normal" });
}

export function registerTextAlign(api) {
  api.statics("text", "text-align", {
    left: "left",
    center: "center",
    right: "right",
    justify: "justify",
    start: "start",
    end: "end",
  });

  api.functional(
    "indent",
    ({ value, negative }, { theme }) => {
      let resolved = spacing(theme, value);
      if (resolved === null) return null;
      if (negative) resolved = negate(resolved);
      return { "text-indent": resolved };
    },
    { negative: true, suggest: spacingKeys },
  );

  api.statics("align", "vertical-align", {
    baseline: "baseline",
    top: "top",
    middle: "middle",
    bottom: "bottom",
    "text-top": "text-top",
    "text-bottom": "text-bottom",
    sub: "sub",
    super: "super",
  });
  api.functional("align", ({ value }) => (value?.arbitrary ? { "vertical-align": value.value } : null));
}

export function registerFont(api) {
  api.functional(
    "font",
    ({ value }, { theme }) => {
      if (!value) return null;
      if (value.arbitrary) {
        const { hint, value: inner } = splitTypeHint(value.value);
        if (hint === "family-name" || (!hint && !isNumber(inner) && !/^var\(/.test(inner))) {
          return { "font-family": inner };
        }
        return null;
      }
      const family = theme.fontFamily[value.value];
      if (!family) return null;
      return { "font-family": Array.isArray(family) ? family.join(", ") : family };
    },
    { suggest: (theme) => Object.keys(theme.fontFamily) },
  );

  api.functional(
    "text",
    ({ value, modifier }, { theme }) => {
      if (!value) return null;
      let size = null;
      let lineHeight = null;
      let letterSpacing = null;
      let fontWeight = null;

      if (value.arbitrary) {
        size = arbitraryOfType(value, "length");
        if (!size) return null;
      } else {
        const entry = theme.fontSize[value.value];
        if (!entry) return null;
        if (Array.isArray(entry)) {
          size = entry[0];
          const options = entry[1];
          if (typeof options === "string") lineHeight = options;
          else if (options) {
            lineHeight = options.lineHeight ?? null;
            letterSpacing = options.letterSpacing ?? null;
            fontWeight = options.fontWeight ?? null;
          }
        } else {
          size = entry;
        }
      }

      if (modifier) {
        if (modifier.arbitrary) lineHeight = modifier.value;
        else lineHeight = theme.lineHeight[modifier.value] ?? spacing(theme, modifier);
        if (!lineHeight) return null;
      }

      const decls = { "font-size": size };
      if (lineHeight) decls["line-height"] = lineHeight;
      if (letterSpacing) decls["letter-spacing"] = letterSpacing;
      if (fontWeight) decls["font-weight"] = fontWeight;
      return decls;
    },
    { suggest: (theme) => Object.keys(theme.fontSize) },
  );

  api.functional(
    "font",
    ({ value }, { theme }) => {
      if (!value) return null;
      if (value.arbitrary) {
        const { hint, value: inner } = splitTypeHint(value.value);
        if (hint === "number" || isNumber(inner) || /^var\(/.test(inner)) return { "font-weight": inner };
        return null;
      }
      const weight = theme.fontWeight[value.value];
      return weight ? { "font-weight": weight } : null;
    },
    { suggest: (theme) => Object.keys(theme.fontWeight) },
  );

  api.statics("", "text-transform", {
    uppercase: "uppercase",
    lowercase: "lowercase",
    capitalize: "capitalize",
    "normal-case": "none",
  });
  api.statics("", "font-style", { italic: "italic", "not-italic": "normal" });

  const numeric = (value) =>
    result({
      decls: {
        "font-variant-numeric":
          "var(--chai-ordinal) var(--chai-slashed-zero) var(--chai-numeric-figure) var(--chai-numeric-spacing) var(--chai-numeric-fraction)",
        ...value,
      },
      uses: ["numeric"],
    });

  api.static("normal-nums", { "font-variant-numeric": "normal" });
  for (const [name, variable, value] of [
    ["ordinal", "--chai-ordinal", "ordinal"],
    ["slashed-zero", "--chai-slashed-zero", "slashed-zero"],
    ["lining-nums", "--chai-numeric-figure", "lining-nums"],
    ["oldstyle-nums", "--chai-numeric-figure", "oldstyle-nums"],
    ["proportional-nums", "--chai-numeric-spacing", "proportional-nums"],
    ["tabular-nums", "--chai-numeric-spacing", "tabular-nums"],
    ["diagonal-fractions", "--chai-numeric-fraction", "diagonal-fractions"],
    ["stacked-fractions", "--chai-numeric-fraction", "stacked-fractions"],
  ]) {
    api.functional(name, ({ value: input }) => (input ? null : numeric({ [variable]: value })), { bare: true });
  }

  api.functional(
    "leading",
    ({ value }, { theme }) => {
      const resolved = fromScale(theme.lineHeight, value) ?? spacing(theme, value);
      return resolved ? { "line-height": resolved } : null;
    },
    { suggest: (theme) => Object.keys(theme.lineHeight) },
  );

  api.functional(
    "tracking",
    ({ value, negative }, { theme }) => {
      const resolved = fromScale(theme.letterSpacing, value);
      if (!resolved) return null;
      return { "letter-spacing": negative ? negate(resolved) : resolved };
    },
    { negative: true, suggest: (theme) => Object.keys(theme.letterSpacing) },
  );

  api.statics("list", "list-style-type", { none: "none", disc: "disc", decimal: "decimal" });
  api.statics("list", "list-style-position", { inside: "inside", outside: "outside" });
  api.functional("list", ({ value }) => (value?.arbitrary ? { "list-style-type": value.value } : null));
}

export function registerTextColor(api) {
  api.functional(
    "text",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? { color } : null;
    },
    { suggest: colorKeys },
  );

  api.statics("", "text-decoration-line", {
    underline: "underline",
    overline: "overline",
    "line-through": "line-through",
    "no-underline": "none",
  });

  api.functional(
    "decoration",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? { "text-decoration-color": color } : null;
    },
    { suggest: colorKeys },
  );
  api.statics("decoration", "text-decoration-style", {
    solid: "solid",
    double: "double",
    dotted: "dotted",
    dashed: "dashed",
    wavy: "wavy",
  });
  api.functional(
    "decoration",
    ({ value }) => {
      if (!value) return null;
      if (value.value === "auto" || value.value === "from-font") return { "text-decoration-thickness": value.value };
      if (value.arbitrary) return isLength(value.value) ? { "text-decoration-thickness": value.value } : null;
      return /^\d+$/.test(value.value) ? { "text-decoration-thickness": `${value.value}px` } : null;
    },
    { suggest: ["0", "1", "2", "4", "8", "auto", "from-font"] },
  );

  api.functional(
    "underline-offset",
    ({ value, negative }) => {
      if (!value) return null;
      let resolved = value.arbitrary ? value.value : value.value === "auto" ? "auto" : /^\d+$/.test(value.value) ? `${value.value}px` : null;
      if (!resolved) return null;
      if (negative) resolved = negate(resolved);
      return { "text-underline-offset": resolved };
    },
    { negative: true, suggest: ["auto", "0", "1", "2", "4", "8"] },
  );

  api.static("antialiased", { "-webkit-font-smoothing": "antialiased", "-moz-osx-font-smoothing": "grayscale" });
  api.static("subpixel-antialiased", { "-webkit-font-smoothing": "auto", "-moz-osx-font-smoothing": "auto" });
}

export function registerTextShadow(api) {
  const shadows = {
    "2xs": "0px 1px 0px rgb(0 0 0 / 0.15)",
    xs: "0px 1px 1px rgb(0 0 0 / 0.2)",
    sm: "0px 1px 0px rgb(0 0 0 / 0.075), 0px 1px 1px rgb(0 0 0 / 0.075), 0px 2px 2px rgb(0 0 0 / 0.075)",
    md: "0px 1px 1px rgb(0 0 0 / 0.1), 0px 1px 2px rgb(0 0 0 / 0.1), 0px 2px 4px rgb(0 0 0 / 0.1)",
    lg: "0px 1px 2px rgb(0 0 0 / 0.1), 0px 3px 2px rgb(0 0 0 / 0.1), 0px 4px 8px rgb(0 0 0 / 0.1)",
    none: "none",
  };
  api.functional(
    "text-shadow",
    ({ value, modifier }, ctx) => {
      if (value && !value.arbitrary && shadows[value.value]) return { "text-shadow": shadows[value.value] };
      if (value?.arbitrary && !resolveColor(ctx, value, null)) return { "text-shadow": value.value };
      const color = resolveColor(ctx, value, modifier);
      if (!color) return null;
      return { "text-shadow": `0px 1px 2px ${color}` };
    },
    { suggest: Object.keys(shadows) },
  );
}
