import { result } from "../core/registry.js";
import { isLength, splitTypeHint } from "../core/values.js";
import { colorKeys, fromScale, negate, resolveColor } from "./helpers.js";

const radiusSides = {
  "": ["border-radius"],
  s: ["border-start-start-radius", "border-end-start-radius"],
  e: ["border-start-end-radius", "border-end-end-radius"],
  t: ["border-top-left-radius", "border-top-right-radius"],
  r: ["border-top-right-radius", "border-bottom-right-radius"],
  b: ["border-bottom-right-radius", "border-bottom-left-radius"],
  l: ["border-top-left-radius", "border-bottom-left-radius"],
  ss: ["border-start-start-radius"],
  se: ["border-start-end-radius"],
  ee: ["border-end-end-radius"],
  es: ["border-end-start-radius"],
  tl: ["border-top-left-radius"],
  tr: ["border-top-right-radius"],
  br: ["border-bottom-right-radius"],
  bl: ["border-bottom-left-radius"],
};

const borderSides = {
  "": [""],
  x: ["-left", "-right"],
  y: ["-top", "-bottom"],
  s: ["-inline-start"],
  e: ["-inline-end"],
  t: ["-top"],
  r: ["-right"],
  b: ["-bottom"],
  l: ["-left"],
};

const styles = ["solid", "dashed", "dotted", "double", "hidden", "none"];

function widthOf(theme, value) {
  if (!value) return theme.borderWidth.DEFAULT;
  if (value.arbitrary) {
    const { hint, value: inner } = splitTypeHint(value.value);
    if (hint === "length" || hint === "line-width" || (!hint && isLength(inner))) return inner;
    return null;
  }
  if (theme.borderWidth[value.value] !== undefined) return theme.borderWidth[value.value];
  return /^\d+$/.test(value.value) ? `${value.value}px` : null;
}

export function registerBorderRadius(api) {
  for (const [side, properties] of Object.entries(radiusSides)) {
    const root = side ? `rounded-${side}` : "rounded";
    api.functional(
      root,
      ({ value }, { theme }) => {
        const resolved = fromScale(theme.borderRadius, value);
        if (resolved === null) return null;
        return Object.fromEntries(properties.map((property) => [property, resolved]));
      },
      { bare: true, suggest: (theme) => Object.keys(theme.borderRadius) },
    );
  }
}

export function registerBorderWidth(api) {
  for (const [side, suffixes] of Object.entries(borderSides)) {
    const root = side ? `border-${side}` : "border";
    api.functional(
      root,
      ({ value }, { theme }) => {
        const resolved = widthOf(theme, value);
        if (resolved === null) return null;
        return Object.fromEntries(suffixes.map((suffix) => [`border${suffix}-width`, resolved]));
      },
      { bare: true, suggest: ["0", "2", "4", "8"] },
    );
  }

  const divider = "& > :not([hidden]) ~ :not([hidden])";
  for (const [axis, property] of [
    ["x", ["border-inline-start-width"]],
    ["y", ["border-top-width"]],
  ]) {
    api.functional(
      `divide-${axis}`,
      ({ value }, { theme }) => {
        const resolved = widthOf(theme, value);
        if (resolved === null) return null;
        const decls = Object.fromEntries(property.map((name) => [name, resolved]));
        return result({ rules: [{ selector: divider, decls: { ...decls, "border-style": "var(--chai-border-style, solid)" } }] });
      },
      { bare: true, suggest: ["0", "2", "4", "8"] },
    );
  }
}

export function registerBorderStyle(api) {
  api.statics("border", "border-style", Object.fromEntries(styles.map((style) => [style, style])));
  const divider = "& > :not([hidden]) ~ :not([hidden])";
  for (const style of styles) {
    api.functional(`divide-${style}`, ({ value }) =>
      value ? null : result({ rules: [{ selector: divider, decls: { "border-style": style } }] }),
    { bare: true });
  }
}

export function registerBorderColor(api) {
  for (const [side, suffixes] of Object.entries(borderSides)) {
    const root = side ? `border-${side}` : "border";
    api.functional(
      root,
      ({ value, modifier }, ctx) => {
        const color = resolveColor(ctx, value, modifier);
        if (!color) return null;
        return Object.fromEntries(suffixes.map((suffix) => [`border${suffix}-color`, color]));
      },
      { suggest: colorKeys },
    );
  }

  api.functional(
    "divide",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      if (!color) return null;
      return result({ rules: [{ selector: "& > :not([hidden]) ~ :not([hidden])", decls: { "border-color": color } }] });
    },
    { suggest: colorKeys },
  );
}

export function registerOutline(api) {
  api.static("outline-hidden", { outline: "2px solid transparent", "outline-offset": "2px" });
  api.static("outline-none", { outline: "2px solid transparent", "outline-offset": "2px" });
  api.functional(
    "outline",
    ({ value }) => {
      if (value) return null;
      return { "outline-style": "solid", "outline-width": "1px" };
    },
    { bare: true },
  );
  api.statics("outline", "outline-style", { solid: "solid", dashed: "dashed", dotted: "dotted", double: "double" });
  api.functional(
    "outline",
    ({ value }) => {
      if (!value) return null;
      if (value.arbitrary) return isLength(value.value) ? { "outline-width": value.value } : null;
      return /^\d+$/.test(value.value) ? { "outline-width": `${value.value}px` } : null;
    },
    { suggest: ["0", "1", "2", "4", "8"] },
  );
  api.functional(
    "outline-offset",
    ({ value, negative }) => {
      if (!value) return null;
      let resolved = value.arbitrary ? value.value : /^\d+$/.test(value.value) ? `${value.value}px` : null;
      if (!resolved) return null;
      if (negative) resolved = negate(resolved);
      return { "outline-offset": resolved };
    },
    { negative: true, suggest: ["0", "1", "2", "4", "8"] },
  );
  api.functional(
    "outline",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? { "outline-color": color } : null;
    },
    { suggest: colorKeys },
  );
}

export function registerRing(api) {
  const ringWidth = (value) => {
    if (!value) return "3px";
    if (value.arbitrary) return isLength(value.value) ? value.value : null;
    return /^\d+$/.test(value.value) ? `${value.value}px` : null;
  };

  api.functional(
    "ring",
    ({ value }) => {
      const width = ringWidth(value);
      if (!width) return null;
      return result({
        decls: {
          "--chai-ring-offset-shadow":
            "var(--chai-ring-inset) 0 0 0 var(--chai-ring-offset-width) var(--chai-ring-offset-color)",
          "--chai-ring-shadow": `var(--chai-ring-inset) 0 0 0 calc(${width} + var(--chai-ring-offset-width)) var(--chai-ring-color)`,
          "box-shadow": "var(--chai-ring-offset-shadow), var(--chai-ring-shadow), var(--chai-shadow, 0 0 #0000)",
        },
        uses: ["shadow"],
      });
    },
    { bare: true, suggest: ["0", "1", "2", "4", "8"] },
  );
  api.static("ring-inset", { "--chai-ring-inset": "inset" });
  api.functional(
    "ring",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? result({ decls: { "--chai-ring-color": color }, uses: ["shadow"] }) : null;
    },
    { suggest: colorKeys },
  );
  api.functional(
    "ring-offset",
    ({ value }) => {
      if (!value) return null;
      const width = value.arbitrary ? (isLength(value.value) ? value.value : null) : /^\d+$/.test(value.value) ? `${value.value}px` : null;
      return width ? result({ decls: { "--chai-ring-offset-width": width }, uses: ["shadow"] }) : null;
    },
    { suggest: ["0", "1", "2", "4", "8"] },
  );
  api.functional(
    "ring-offset",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? result({ decls: { "--chai-ring-offset-color": color }, uses: ["shadow"] }) : null;
    },
    { suggest: colorKeys },
  );
}
