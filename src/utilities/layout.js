import { result } from "../core/registry.js";
import { fraction, fromScale, integer, negate, spacing, spacingKeys } from "./helpers.js";

const insetKeywords = { auto: "auto", full: "100%" };

function insetValue(theme, value, modifier) {
  return fraction(value, modifier) ?? spacing(theme, value, { keywords: insetKeywords });
}

export function registerContainer(api) {
  api.functional(
    "container",
    (_, { theme }) => {
      const { center, padding } = theme.container ?? {};
      const base = { width: "100%" };
      if (center) {
        base["margin-left"] = "auto";
        base["margin-right"] = "auto";
      }
      if (typeof padding === "string") {
        base["padding-left"] = padding;
        base["padding-right"] = padding;
      } else if (padding?.DEFAULT) {
        base["padding-left"] = padding.DEFAULT;
        base["padding-right"] = padding.DEFAULT;
      }

      const rules = Object.entries(theme.screens)
        .filter(([, width]) => typeof width === "string")
        .map(([name, width]) => {
          const decls = { "max-width": width };
          if (padding && typeof padding === "object" && padding[name]) {
            decls["padding-left"] = padding[name];
            decls["padding-right"] = padding[name];
          }
          return { at: [`@media (min-width: ${width})`], decls };
        });

      return result({ decls: base, rules });
    },
    { bare: true },
  );
}

export function registerAccessibility(api) {
  api.static("sr-only", {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: "0",
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    "white-space": "nowrap",
    "border-width": "0",
  });
  api.static("not-sr-only", {
    position: "static",
    width: "auto",
    height: "auto",
    padding: "0",
    margin: "0",
    overflow: "visible",
    clip: "auto",
    "white-space": "normal",
  });
  api.statics("pointer-events", "pointer-events", { none: "none", auto: "auto" });
  api.statics("", "visibility", { visible: "visible", invisible: "hidden", collapse: "collapse" });
  api.statics("", "position", {
    static: "static",
    fixed: "fixed",
    absolute: "absolute",
    relative: "relative",
    sticky: "sticky",
  });
}

export function registerInset(api) {
  const sides = [
    ["inset", ["inset"]],
    ["inset-x", ["left", "right"]],
    ["inset-y", ["top", "bottom"]],
    ["start", ["inset-inline-start"]],
    ["end", ["inset-inline-end"]],
    ["top", ["top"]],
    ["right", ["right"]],
    ["bottom", ["bottom"]],
    ["left", ["left"]],
  ];

  for (const [root, properties] of sides) {
    api.functional(
      root,
      ({ value, modifier, negative }, { theme }) => {
        let resolved = insetValue(theme, value, modifier);
        if (resolved === null) return null;
        if (negative) resolved = negate(resolved);
        return Object.fromEntries(properties.map((property) => [property, resolved]));
      },
      { negative: true, suggest: (theme) => [...spacingKeys(theme), "auto", "full", "1/2"] },
    );
  }

  api.statics("", "isolation", { isolate: "isolate", "isolation-auto": "auto" });

  api.functional(
    "z",
    ({ value, negative }, { theme }) => {
      const resolved = fromScale(theme.zIndex, value) ?? integer(value);
      if (resolved === null) return null;
      return { "z-index": negative ? negate(resolved) : resolved };
    },
    { negative: true, suggest: (theme) => Object.keys(theme.zIndex) },
  );

  api.functional(
    "order",
    ({ value, negative }) => {
      const keywords = { first: "-9999", last: "9999", none: "0" };
      const resolved = keywords[value?.value] ?? integer(value);
      if (resolved === null) return null;
      return { order: negative ? negate(resolved) : resolved };
    },
    { negative: true, suggest: ["first", "last", "none", "1", "2", "3", "4", "5", "6"] },
  );
}

export function registerGridPlacement(api) {
  for (const [axis, property] of [
    ["col", "grid-column"],
    ["row", "grid-row"],
  ]) {
    api.functional(
      axis,
      ({ value }) => {
        if (!value) return null;
        if (value.arbitrary) return { [property]: value.value };
        if (value.value === "auto") return { [property]: "auto" };
        return integer(value) ? { [property]: value.value } : null;
      },
      { suggest: ["auto"] },
    );
    api.functional(
      `${axis}-span`,
      ({ value }) => {
        if (value?.value === "full") return { [property]: "1 / -1" };
        const span = integer(value);
        return span ? { [property]: `span ${span} / span ${span}` } : null;
      },
      { suggest: ["1", "2", "3", "4", "5", "6", "12", "full"] },
    );
    for (const edge of ["start", "end"]) {
      api.functional(
        `${axis}-${edge}`,
        ({ value, negative }) => {
          if (value?.value === "auto") return { [`${property}-${edge}`]: "auto" };
          const line = integer(value);
          return line ? { [`${property}-${edge}`]: negative ? negate(line) : line } : null;
        },
        { negative: true, suggest: ["1", "2", "3", "4", "auto"] },
      );
    }
  }

  api.statics("float", "float", { start: "inline-start", end: "inline-end", right: "right", left: "left", none: "none" });
  api.statics("clear", "clear", { start: "inline-start", end: "inline-end", left: "left", right: "right", both: "both", none: "none" });
}

export function registerDisplay(api) {
  api.statics("box", "box-sizing", { border: "border-box", content: "content-box" });

  api.functional(
    "line-clamp",
    ({ value }) => {
      if (value?.value === "none") {
        return { overflow: "visible", display: "block", "-webkit-box-orient": "horizontal", "-webkit-line-clamp": "unset" };
      }
      const lines = integer(value);
      if (!lines) return null;
      return { overflow: "hidden", display: "-webkit-box", "-webkit-box-orient": "vertical", "-webkit-line-clamp": lines };
    },
    { suggest: ["1", "2", "3", "4", "5", "6", "none"] },
  );

  api.statics("", "display", {
    block: "block",
    "inline-block": "inline-block",
    inline: "inline",
    flex: "flex",
    "inline-flex": "inline-flex",
    table: "table",
    "inline-table": "inline-table",
    "table-caption": "table-caption",
    "table-cell": "table-cell",
    "table-column": "table-column",
    "table-column-group": "table-column-group",
    "table-footer-group": "table-footer-group",
    "table-header-group": "table-header-group",
    "table-row-group": "table-row-group",
    "table-row": "table-row",
    "flow-root": "flow-root",
    grid: "grid",
    "inline-grid": "inline-grid",
    contents: "contents",
    "list-item": "list-item",
    hidden: "none",
  });

  api.functional(
    "aspect",
    ({ value, modifier }, { theme }) => {
      if (modifier && value && !value.arbitrary && !modifier.arbitrary) {
        return /^\d+$/.test(value.value) && /^\d+$/.test(modifier.value)
          ? { "aspect-ratio": `${value.value} / ${modifier.value}` }
          : null;
      }
      const resolved = fromScale(theme.aspectRatio, value);
      return resolved ? { "aspect-ratio": resolved.replace(/\s*\/\s*/, " / ") } : null;
    },
    { suggest: (theme) => Object.keys(theme.aspectRatio) },
  );
}

export function registerOverflow(api) {
  const values = { auto: "auto", hidden: "hidden", clip: "clip", visible: "visible", scroll: "scroll" };
  api.statics("overflow", "overflow", values);
  api.statics("overflow-x", "overflow-x", values);
  api.statics("overflow-y", "overflow-y", values);
  const overscroll = { auto: "auto", contain: "contain", none: "none" };
  api.statics("overscroll", "overscroll-behavior", overscroll);
  api.statics("overscroll-x", "overscroll-behavior-x", overscroll);
  api.statics("overscroll-y", "overscroll-behavior-y", overscroll);
  api.statics("scroll", "scroll-behavior", { auto: "auto", smooth: "smooth" });
}

export function registerObject(api) {
  api.statics("object", "object-fit", { contain: "contain", cover: "cover", fill: "fill", none: "none", "scale-down": "scale-down" });
  api.statics("object", "object-position", {
    bottom: "bottom",
    center: "center",
    left: "left",
    "left-bottom": "left bottom",
    "left-top": "left top",
    right: "right",
    "right-bottom": "right bottom",
    "right-top": "right top",
    top: "top",
  });
  api.functional("object", ({ value }) => (value?.arbitrary ? { "object-position": value.value } : null));
}

export function registerColumns(api) {
  api.functional(
    "columns",
    ({ value }, { theme }) => {
      const resolved = fromScale(theme.columns, value) ?? integer(value);
      return resolved ? { columns: resolved } : null;
    },
    { suggest: (theme) => [...Object.keys(theme.columns), "1", "2", "3", "4"] },
  );
  const breaks = { auto: "auto", avoid: "avoid", all: "all", "avoid-page": "avoid-page", page: "page", left: "left", right: "right", column: "column" };
  api.statics("break-before", "break-before", breaks);
  api.statics("break-after", "break-after", breaks);
  api.statics("break-inside", "break-inside", { auto: "auto", avoid: "avoid", "avoid-page": "avoid-page", "avoid-column": "avoid-column" });
  api.statics("box-decoration", "box-decoration-break", { clone: "clone", slice: "slice" });
}
