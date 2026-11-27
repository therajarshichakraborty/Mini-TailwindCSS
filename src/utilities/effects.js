import { result } from "../core/registry.js";
import { formatNumber } from "../core/values.js";
import { blendModes } from "./backgrounds.js";
import { colorKeys, fromScale, resolveColor } from "./helpers.js";

const coloredShadow = (shadow) => shadow.replace(/rgb\([^)]*\)/g, "var(--mt-shadow-color)");

const percentScale = (value) => {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  if (!/^\d+$/.test(value.value)) return null;
  return formatNumber(Number(value.value) / 100);
};

export function registerOpacity(api) {
  api.functional(
    "opacity",
    ({ value }) => {
      const resolved = percentScale(value);
      return resolved === null ? null : { opacity: resolved };
    },
    { suggest: ["0", "5", "10", "20", "25", "30", "40", "50", "60", "70", "75", "80", "90", "95", "100"] },
  );
  api.statics("mix-blend", "mix-blend-mode", {
    ...Object.fromEntries(blendModes.map((mode) => [mode, mode])),
    "plus-darker": "plus-darker",
    "plus-lighter": "plus-lighter",
  });
}

export function registerShadow(api) {
  api.functional(
    "shadow",
    ({ value }, { theme }) => {
      const shadow = fromScale(theme.boxShadow, value);
      if (!shadow || (value?.arbitrary && resolveColor({ colors: {} }, value, null))) return null;
      return result({
        decls: {
          "--mt-shadow": shadow,
          "--mt-shadow-colored": coloredShadow(shadow),
          "box-shadow": "var(--mt-ring-offset-shadow, 0 0 #0000), var(--mt-ring-shadow, 0 0 #0000), var(--mt-shadow)",
        },
        uses: ["shadow"],
      });
    },
    { bare: true, suggest: (theme) => Object.keys(theme.boxShadow) },
  );

  api.functional(
    "shadow",
    ({ value, modifier }, ctx) => {
      const color = resolveColor(ctx, value, modifier);
      if (!color) return null;
      return result({
        decls: { "--mt-shadow-color": color, "--mt-shadow": "var(--mt-shadow-colored)" },
        uses: ["shadow"],
      });
    },
    { suggest: colorKeys },
  );
}

const filterChain =
  "var(--mt-blur) var(--mt-brightness) var(--mt-contrast) var(--mt-grayscale) var(--mt-hue-rotate) var(--mt-invert) var(--mt-saturate) var(--mt-sepia) var(--mt-drop-shadow)";

const backdropChain =
  "var(--mt-backdrop-blur) var(--mt-backdrop-brightness) var(--mt-backdrop-contrast) var(--mt-backdrop-grayscale) var(--mt-backdrop-hue-rotate) var(--mt-backdrop-invert) var(--mt-backdrop-opacity) var(--mt-backdrop-saturate) var(--mt-backdrop-sepia)";

function filterUtility(api, root, variable, resolve, { backdrop = false, bare = false, negative = false, suggest = null } = {}) {
  api.functional(
    root,
    (input, ctx) => {
      const resolved = resolve(input, ctx);
      if (resolved === null || resolved === undefined) return null;
      const decls = { [variable]: resolved };
      if (backdrop) {
        decls["-webkit-backdrop-filter"] = backdropChain;
        decls["backdrop-filter"] = backdropChain;
      } else {
        decls.filter = filterChain;
      }
      return result({ decls, uses: [backdrop ? "backdrop" : "filter"] });
    },
    { bare, negative, suggest },
  );
}

const ratio = ({ value }) => {
  if (!value) return null;
  if (value.arbitrary) return value.value;
  return /^\d+$/.test(value.value) ? formatNumber(Number(value.value) / 100) : null;
};

const hue = ({ value, negative }) => {
  if (!value) return null;
  const degrees = value.arbitrary ? value.value : /^\d+$/.test(value.value) ? `${value.value}deg` : null;
  if (!degrees) return null;
  return `hue-rotate(${negative ? `calc(${degrees} * -1)` : degrees})`;
};

const toggle = (fn) => ({ value }) => {
  if (!value) return `${fn}(100%)`;
  if (value.arbitrary) return `${fn}(${value.value})`;
  return /^\d+$/.test(value.value) ? `${fn}(${value.value}%)` : null;
};

export function registerFilters(api) {
  api.static("filter", { filter: filterChain }, { uses: ["filter"] });
  api.static("filter-none", { filter: "none" });

  filterUtility(api, "blur", "--mt-blur", ({ value }, { theme }) => {
    const resolved = fromScale(theme.blur, value);
    return resolved === null ? null : `blur(${resolved})`;
  }, { bare: true, suggest: (theme) => Object.keys(theme.blur) });

  for (const [name, fn] of [
    ["brightness", "brightness"],
    ["contrast", "contrast"],
    ["saturate", "saturate"],
  ]) {
    filterUtility(api, name, `--mt-${name}`, (input) => {
      const resolved = ratio(input);
      return resolved === null ? null : `${fn}(${resolved})`;
    }, { suggest: ["0", "50", "75", "90", "95", "100", "105", "110", "125", "150", "200"] });
  }

  filterUtility(api, "drop-shadow", "--mt-drop-shadow", ({ value }, { theme }) => {
    const resolved = fromScale(theme.dropShadow, value);
    if (resolved === null) return null;
    if (value?.arbitrary) return `drop-shadow(${resolved})`;
    return (Array.isArray(resolved) ? resolved : [resolved]).map((shadow) => `drop-shadow(${shadow})`).join(" ");
  }, { bare: true, suggest: (theme) => Object.keys(theme.dropShadow) });

  filterUtility(api, "grayscale", "--mt-grayscale", toggle("grayscale"), { bare: true, suggest: ["0"] });
  filterUtility(api, "hue-rotate", "--mt-hue-rotate", hue, { negative: true, suggest: ["0", "15", "30", "60", "90", "180"] });
  filterUtility(api, "invert", "--mt-invert", toggle("invert"), { bare: true, suggest: ["0"] });
  filterUtility(api, "sepia", "--mt-sepia", toggle("sepia"), { bare: true, suggest: ["0"] });

  api.static("backdrop-filter", { "-webkit-backdrop-filter": backdropChain, "backdrop-filter": backdropChain }, { uses: ["backdrop"] });
  api.static("backdrop-filter-none", { "-webkit-backdrop-filter": "none", "backdrop-filter": "none" });

  filterUtility(api, "backdrop-blur", "--mt-backdrop-blur", ({ value }, { theme }) => {
    const resolved = fromScale(theme.blur, value);
    return resolved === null ? null : `blur(${resolved})`;
  }, { backdrop: true, bare: true, suggest: (theme) => Object.keys(theme.blur) });

  for (const name of ["brightness", "contrast", "saturate", "opacity"]) {
    filterUtility(api, `backdrop-${name}`, `--mt-backdrop-${name}`, (input) => {
      const resolved = ratio(input);
      return resolved === null ? null : `${name}(${resolved})`;
    }, { backdrop: true, suggest: ["0", "50", "100", "150"] });
  }

  filterUtility(api, "backdrop-grayscale", "--mt-backdrop-grayscale", toggle("grayscale"), { backdrop: true, bare: true });
  filterUtility(api, "backdrop-hue-rotate", "--mt-backdrop-hue-rotate", hue, { backdrop: true, negative: true });
  filterUtility(api, "backdrop-invert", "--mt-backdrop-invert", toggle("invert"), { backdrop: true, bare: true });
  filterUtility(api, "backdrop-sepia", "--mt-backdrop-sepia", toggle("sepia"), { backdrop: true, bare: true });
}

