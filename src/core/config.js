import { defaultTheme } from "./theme.js";

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export function deepMerge(target, source) {
  const output = { ...target };
  for (const [key, value] of Object.entries(source ?? {})) {
    output[key] =
      isPlainObject(value) && isPlainObject(output[key])
        ? deepMerge(output[key], value)
        : value;
  }
  return output;
}

export function resolveConfig(userConfig = {}) {
  const { extend = {}, ...overrides } = userConfig.theme ?? {};
  const theme = deepMerge({ ...defaultTheme, ...overrides }, extend);

  return {
    prefix: userConfig.prefix ?? "",
    important: userConfig.important ?? false,
    darkMode: userConfig.darkMode ?? "media",
    preflight: userConfig.preflight ?? true,
    safelist: userConfig.safelist ?? [],
    blocklist: new Set(userConfig.blocklist ?? []),
    minify: userConfig.minify ?? false,
    theme,
  };
}

export function flattenColors(colors, path = [], out = {}) {
  for (const [key, value] of Object.entries(colors)) {
    if (isPlainObject(value)) {
      flattenColors(value, key === "DEFAULT" ? path : [...path, key], out);
    } else {
      const name = key === "DEFAULT" ? path.join("-") : [...path, key].join("-");
      if (name) out[name] = value;
    }
  }
  return out;
}
