import { result } from "../core/registry.js";
import { formatNumber } from "../core/values.js";
import { fraction, negate, spacing, spacingKeys } from "./helpers.js";

const transformChain =
  "translate(var(--chai-translate-x), var(--chai-translate-y)) rotate(var(--chai-rotate)) skewX(var(--chai-skew-x)) skewY(var(--chai-skew-y)) scaleX(var(--chai-scale-x)) scaleY(var(--chai-scale-y))";

const transform = (decls) => result({ decls: { ...decls, transform: transformChain }, uses: ["transform"] });

const degrees = (value) => {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  return /^\d+(\.\d+)?$/.test(value.value) ? `${value.value}deg` : null;
};

const scaleValue = (value) => {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  return /^\d+$/.test(value.value) ? formatNumber(Number(value.value) / 100) : null;
};

export function registerTransforms(api) {
  api.statics("origin", "transform-origin", {
    center: "center",
    top: "top",
    "top-right": "top right",
    right: "right",
    "bottom-right": "bottom right",
    bottom: "bottom",
    "bottom-left": "bottom left",
    left: "left",
    "top-left": "top left",
  });
  api.functional("origin", ({ value }) => (value?.arbitrary ? { "transform-origin": value.value } : null));

  for (const [axis, variables] of [
    ["translate", ["--chai-translate-x", "--chai-translate-y"]],
    ["translate-x", ["--chai-translate-x"]],
    ["translate-y", ["--chai-translate-y"]],
  ]) {
    api.functional(
      axis,
      ({ value, modifier, negative }, { theme }) => {
        let resolved = fraction(value, modifier) ?? spacing(theme, value, { keywords: { full: "100%" } });
        if (resolved === null) return null;
        if (negative) resolved = negate(resolved);
        return transform(Object.fromEntries(variables.map((variable) => [variable, resolved])));
      },
      { negative: true, suggest: (theme) => [...spacingKeys(theme), "full", "1/2"] },
    );
  }

  api.functional(
    "rotate",
    ({ value, negative }) => {
      let resolved = degrees(value);
      if (resolved === null) return null;
      if (negative) resolved = negate(resolved);
      return transform({ "--chai-rotate": resolved });
    },
    { negative: true, suggest: ["0", "1", "2", "3", "6", "12", "45", "90", "180"] },
  );

  for (const axis of ["x", "y"]) {
    api.functional(
      `skew-${axis}`,
      ({ value, negative }) => {
        let resolved = degrees(value);
        if (resolved === null) return null;
        if (negative) resolved = negate(resolved);
        return transform({ [`--chai-skew-${axis}`]: resolved });
      },
      { negative: true, suggest: ["0", "1", "2", "3", "6", "12"] },
    );
  }

  for (const [root, variables] of [
    ["scale", ["--chai-scale-x", "--chai-scale-y"]],
    ["scale-x", ["--chai-scale-x"]],
    ["scale-y", ["--chai-scale-y"]],
  ]) {
    api.functional(
      root,
      ({ value, negative }) => {
        let resolved = scaleValue(value);
        if (resolved === null) return null;
        if (negative) resolved = negate(resolved);
        return transform(Object.fromEntries(variables.map((variable) => [variable, resolved])));
      },
      { negative: true, suggest: ["0", "50", "75", "90", "95", "100", "105", "110", "125", "150"] },
    );
  }

  api.static("transform", { transform: transformChain }, { uses: ["transform"] });
  api.static("transform-cpu", { transform: transformChain }, { uses: ["transform"] });
  api.static(
    "transform-gpu",
    {
      transform:
        "translate3d(var(--chai-translate-x), var(--chai-translate-y), 0) rotate(var(--chai-rotate)) skewX(var(--chai-skew-x)) skewY(var(--chai-skew-y)) scaleX(var(--chai-scale-x)) scaleY(var(--chai-scale-y))",
    },
    { uses: ["transform"] },
  );
  api.static("transform-none", { transform: "none" });

  api.functional(
    "perspective",
    ({ value }, { theme }) => {
      if (!value) return null;
      if (value.value === "none") return { perspective: "none" };
      const resolved = value.arbitrary ? value.value : theme.perspective?.[value.value];
      return resolved ? { perspective: resolved } : null;
    },
    { suggest: (theme) => [...Object.keys(theme.perspective ?? {}), "none"] },
  );
  api.statics("backface", "backface-visibility", { visible: "visible", hidden: "hidden" });
  api.statics("transform", "transform-style", { "3d": "preserve-3d", flat: "flat" });
}

export function registerAnimation(api) {
  api.functional(
    "animate",
    ({ value }, { theme }) => {
      if (!value) return null;
      if (value.arbitrary) {
        const name = /^([a-z][\w-]*)/i.exec(value.value)?.[1];
        const frames = name && theme.keyframes[name];
        return result({ decls: { animation: value.value }, globals: frames ? [{ name, frames }] : [] });
      }
      const animation = theme.animation[value.value];
      if (!animation) return null;
      const name = animation.split(" ")[0];
      const frames = theme.keyframes[name];
      return result({ decls: { animation }, globals: frames ? [{ name, frames }] : [] });
    },
    { suggest: (theme) => Object.keys(theme.animation) },
  );
}

export function registerTransitions(api) {
  const timing = "cubic-bezier(0.4, 0, 0.2, 1)";
  const transitions = {
    DEFAULT:
      "color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, -webkit-backdrop-filter, backdrop-filter",
    all: "all",
    colors: "color, background-color, border-color, text-decoration-color, fill, stroke",
    opacity: "opacity",
    shadow: "box-shadow",
    transform: "transform",
  };

  api.functional(
    "transition",
    ({ value }) => {
      if (value?.value === "none") return { "transition-property": "none" };
      const property = value ? (value.arbitrary ? value.value : transitions[value.value]) : transitions.DEFAULT;
      if (!property) return null;
      return {
        "transition-property": property,
        "transition-timing-function": `var(--chai-ease, ${timing})`,
        "transition-duration": "var(--chai-duration, 150ms)",
      };
    },
    { bare: true, suggest: ["all", "colors", "opacity", "shadow", "transform", "none"] },
  );

  const time = (value) => {
    if (!value) return null;
    if (value.arbitrary) return value.value;
    if (value.value === "initial") return "initial";
    return /^\d+$/.test(value.value) ? `${value.value}ms` : null;
  };

  api.functional(
    "delay",
    ({ value }) => {
      const resolved = time(value);
      return resolved ? { "transition-delay": resolved } : null;
    },
    { suggest: ["0", "75", "100", "150", "200", "300", "500", "700", "1000"] },
  );
  api.functional(
    "duration",
    ({ value }) => {
      const resolved = time(value);
      return resolved ? { "--chai-duration": resolved, "transition-duration": resolved } : null;
    },
    { suggest: ["0", "75", "100", "150", "200", "300", "500", "700", "1000"] },
  );
  api.functional(
    "ease",
    ({ value }, { theme }) => {
      if (!value) return null;
      const resolved = value.arbitrary ? value.value : theme.transitionTimingFunction[value.value];
      return resolved ? { "--chai-ease": resolved, "transition-timing-function": resolved } : null;
    },
    { suggest: (theme) => Object.keys(theme.transitionTimingFunction).filter((key) => key !== "DEFAULT") },
  );
  api.statics("transition", "transition-behavior", { normal: "normal", discrete: "allow-discrete" });
}
