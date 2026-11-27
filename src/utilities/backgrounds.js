import { result } from "../core/registry.js";
import { isImage, isPercentage, isLength, splitTypeHint, withAlpha } from "../core/values.js";
import { colorKeys, resolveColor } from "./helpers.js";

const directions = {
  t: "to top",
  tr: "to top right",
  r: "to right",
  br: "to bottom right",
  b: "to bottom",
  bl: "to bottom left",
  l: "to left",
  tl: "to top left",
};

const transparentOf = (color) =>
  /^#|^rgb/.test(color) ? withAlpha(color, "0") : `color-mix(in oklab, ${color} 0%, transparent)`;

export function registerBackgroundColor(api) {
  api.functional(
    "bg",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? { "background-color": color } : null;
    },
    { suggest: colorKeys },
  );
}

export function registerBackgroundImage(api) {
  api.static("bg-none", { "background-image": "none" });

  for (const [key, direction] of Object.entries(directions)) {
    const decls = { "background-image": `linear-gradient(${direction}, var(--chai-gradient-stops))` };
    api.static(`bg-gradient-to-${key}`, decls);
    api.static(`bg-linear-to-${key}`, decls);
  }

  api.functional(
    "bg-linear",
    ({ value, negative }) => {
      if (!value) return null;
      if (value.arbitrary) return { "background-image": `linear-gradient(${value.value}, var(--chai-gradient-stops))` };
      if (!/^\d+$/.test(value.value)) return null;
      return { "background-image": `linear-gradient(${negative ? "-" : ""}${value.value}deg, var(--chai-gradient-stops))` };
    },
    { negative: true, suggest: ["45", "90", "135", "180"] },
  );

  api.functional(
    "bg-radial",
    ({ value }) => ({
      "background-image": `radial-gradient(${value?.arbitrary ? `${value.value}, ` : ""}var(--chai-gradient-stops))`,
    }),
    { bare: true },
  );

  api.functional(
    "bg-conic",
    ({ value, negative }) => {
      if (value && !value.arbitrary && !/^\d+$/.test(value.value)) return null;
      const angle = value ? (value.arbitrary ? value.value : `from ${negative ? "-" : ""}${value.value}deg`) : null;
      return { "background-image": `conic-gradient(${angle ? `${angle}, ` : ""}var(--chai-gradient-stops))` };
    },
    { bare: true, negative: true },
  );

  api.functional("bg", ({ value }) => {
    if (!value?.arbitrary) return null;
    const { hint, value: inner } = splitTypeHint(value.value);
    if (hint === "image" || hint === "url" || (!hint && isImage(inner))) return { "background-image": inner };
    return null;
  });
}

export function registerGradientStops(api) {
  const positionOf = (value) => {
    if (!value) return null;
    if (value.arbitrary) return isPercentage(value.value) || isLength(value.value) ? value.value : null;
    return isPercentage(value.value) ? value.value : null;
  };

  api.functional(
    "from",
    ({ value, modifier }, ctx) => {
      const position = positionOf(value);
      if (position) return result({ decls: { "--chai-gradient-from-position": position }, uses: ["gradient"] });
      const color = resolveColor(ctx, value, modifier);
      if (!color) return null;
      return result({
        decls: {
          "--chai-gradient-from": `${color} var(--chai-gradient-from-position)`,
          "--chai-gradient-to": `${transparentOf(color)} var(--chai-gradient-to-position)`,
          "--chai-gradient-stops": "var(--chai-gradient-from), var(--chai-gradient-to)",
        },
        uses: ["gradient"],
      });
    },
    { suggest: colorKeys },
  );

  api.functional(
    "via",
    ({ value, modifier }, ctx) => {
      const position = positionOf(value);
      if (position) return result({ decls: { "--chai-gradient-via-position": position }, uses: ["gradient"] });
      const color = resolveColor(ctx, value, modifier);
      if (!color) return null;
      return result({
        decls: {
          "--chai-gradient-to": `${transparentOf(color)} var(--chai-gradient-to-position)`,
          "--chai-gradient-stops": `var(--chai-gradient-from), ${color} var(--chai-gradient-via-position), var(--chai-gradient-to)`,
        },
        uses: ["gradient"],
      });
    },
    { suggest: colorKeys },
  );

  api.functional(
    "to",
    ({ value, modifier }, ctx) => {
      const position = positionOf(value);
      if (position) return result({ decls: { "--chai-gradient-to-position": position }, uses: ["gradient"] });
      const color = resolveColor(ctx, value, modifier);
      if (!color) return null;
      return result({
        decls: { "--chai-gradient-to": `${color} var(--chai-gradient-to-position)` },
        uses: ["gradient"],
      });
    },
    { suggest: colorKeys },
  );
}

export function registerBackgroundProperties(api) {
  api.statics("bg", "background-attachment", { fixed: "fixed", local: "local", scroll: "scroll" });
  api.statics("bg-clip", "background-clip", {
    border: "border-box",
    padding: "padding-box",
    content: "content-box",
  });
  api.static("bg-clip-text", { "-webkit-background-clip": "text", "background-clip": "text" });
  api.statics("bg", "background-position", {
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
  api.statics("bg", "background-repeat", {
    repeat: "repeat",
    "no-repeat": "no-repeat",
    "repeat-x": "repeat-x",
    "repeat-y": "repeat-y",
    "repeat-round": "round",
    "repeat-space": "space",
  });
  api.statics("bg", "background-size", { auto: "auto", cover: "cover", contain: "contain" });
  api.functional("bg", ({ value }) => {
    if (!value?.arbitrary) return null;
    const { hint, value: inner } = splitTypeHint(value.value);
    if (hint === "length" || hint === "size" || hint === "bg-size") return { "background-size": inner };
    if (hint === "position") return { "background-position": inner };
    if (!hint && /^(\S+\s+)?(top|bottom|left|right|center)\b/.test(inner)) return { "background-position": inner };
    return null;
  });
  api.statics("bg-origin", "background-origin", {
    border: "border-box",
    padding: "padding-box",
    content: "content-box",
  });
  api.statics("bg-blend", "background-blend-mode", Object.fromEntries(blendModes.map((mode) => [mode, mode])));
}

export const blendModes = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "color-dodge",
  "color-burn",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity",
];

export function registerSvg(api) {
  api.static("fill-none", { fill: "none" });
  api.functional(
    "fill",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier, { strict: false });
      return color ? { fill: color } : null;
    },
    { suggest: colorKeys },
  );
  api.static("stroke-none", { stroke: "none" });
  api.functional(
    "stroke",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      return color ? { stroke: color } : null;
    },
    { suggest: colorKeys },
  );
  api.functional(
    "stroke",
    ({ value }) => {
      if (!value) return null;
      if (value.arbitrary) return isLength(value.value) || /^\d/.test(value.value) ? { "stroke-width": value.value } : null;
      return /^\d+(\.\d+)?$/.test(value.value) ? { "stroke-width": value.value } : null;
    },
    { suggest: ["0", "1", "2"] },
  );
}
