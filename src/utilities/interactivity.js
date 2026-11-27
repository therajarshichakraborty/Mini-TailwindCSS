import { result } from "../core/registry.js";
import { colorKeys, negate, resolveColor, spacing, spacingKeys } from "./helpers.js";

export function registerInteractivity(api) {
  api.statics("cursor", "cursor", Object.fromEntries(
    [
      "auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu",
      "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing",
      "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize",
      "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize",
      "zoom-in", "zoom-out",
    ].map((cursor) => [cursor, cursor]),
  ));
  api.functional("cursor", ({ value }) => (value?.arbitrary ? { cursor: value.value } : null));

  api.statics("touch", "touch-action", {
    auto: "auto",
    none: "none",
    "pan-x": "pan-x",
    "pan-left": "pan-left",
    "pan-right": "pan-right",
    "pan-y": "pan-y",
    "pan-up": "pan-up",
    "pan-down": "pan-down",
    "pinch-zoom": "pinch-zoom",
    manipulation: "manipulation",
  });

  api.static("select-none", { "-webkit-user-select": "none", "user-select": "none" });
  api.static("select-text", { "-webkit-user-select": "text", "user-select": "text" });
  api.static("select-all", { "-webkit-user-select": "all", "user-select": "all" });
  api.static("select-auto", { "-webkit-user-select": "auto", "user-select": "auto" });

  api.statics("resize", "resize", { none: "none", y: "vertical", x: "horizontal", DEFAULT: "both" });

  api.statics("snap", "scroll-snap-align", { start: "start", end: "end", center: "center", "align-none": "none" });
  api.statics("snap", "scroll-snap-stop", { normal: "normal", always: "always" });
  api.static("snap-none", { "scroll-snap-type": "none" });
  for (const axis of ["x", "y", "both"]) {
    api.static(
      `snap-${axis}`,
      { "scroll-snap-type": `${axis} var(--chai-scroll-snap-strictness)` },
      { uses: ["snap"] },
    );
  }
  api.static("snap-mandatory", { "--chai-scroll-snap-strictness": "mandatory" });
  api.static("snap-proximity", { "--chai-scroll-snap-strictness": "proximity" });

  for (const [prefix, property, allowNegative] of [
    ["scroll-m", "scroll-margin", true],
    ["scroll-p", "scroll-padding", false],
  ]) {
    for (const [suffix, sides] of [
      ["", [""]],
      ["x", ["-left", "-right"]],
      ["y", ["-top", "-bottom"]],
      ["s", ["-inline-start"]],
      ["e", ["-inline-end"]],
      ["t", ["-top"]],
      ["r", ["-right"]],
      ["b", ["-bottom"]],
      ["l", ["-left"]],
    ]) {
      api.functional(
        `${prefix}${suffix}`,
        ({ value, negative }, { theme }) => {
          let resolved = spacing(theme, value);
          if (resolved === null) return null;
          if (negative) resolved = negate(resolved);
          return Object.fromEntries(sides.map((side) => [`${property}${side}`, resolved]));
        },
        { negative: allowNegative, suggest: spacingKeys },
      );
    }
  }

  api.statics("appearance", "appearance", { none: "none", auto: "auto" });
  api.statics("scheme", "color-scheme", {
    normal: "normal",
    dark: "dark",
    light: "light",
    "light-dark": "light dark",
    "only-dark": "only dark",
    "only-light": "only light",
  });
  api.statics("field-sizing", "field-sizing", { fixed: "fixed", content: "content" });

  api.functional(
    "accent",
    ({ value, modifier }, ctx) => {
      if (value?.value === "auto") return { "accent-color": "auto" };
      const color = resolveColor(ctx, value, modifier, { strict: false });
      return color ? { "accent-color": color } : null;
    },
    { suggest: colorKeys },
  );

  api.functional(
    "caret",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier, { strict: false });
      return color ? { "caret-color": color } : null;
    },
    { suggest: colorKeys },
  );

  api.functional(
    "placeholder",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? result({ rules: [{ selector: "&::placeholder", decls: { color } }] }) : null;
    },
    { suggest: colorKeys },
  );

  api.statics("will-change", "will-change", {
    auto: "auto",
    scroll: "scroll-position",
    contents: "contents",
    transform: "transform",
  });
  api.functional("will-change", ({ value }) => (value?.arbitrary ? { "will-change": value.value } : null));

  api.static("content-none", { "--chai-content": "none", content: "none" });
  api.functional("content", ({ value }) => {
    if (!value?.arbitrary) return null;
    return { "--chai-content": value.value, content: "var(--chai-content)" };
  });

  api.functional(
    "@container",
    ({ value, modifier }) => {
      if (value) return null;
      const decls = { "container-type": "inline-size" };
      if (modifier && !modifier.arbitrary) decls["container-name"] = modifier.value;
      return decls;
    },
    { bare: true },
  );
  api.static("@container-normal", { "container-type": "normal" });
  api.static("@container-size", { "container-type": "size" });
}
