import { fraction, spacing, spacingKeys } from "./helpers.js";

const common = {
  auto: "auto",
  full: "100%",
  min: "min-content",
  max: "max-content",
  fit: "fit-content",
  px: "1px",
};

const widthKeywords = {
  ...common,
  screen: "100vw",
  svw: "100svw",
  lvw: "100lvw",
  dvw: "100dvw",
};

const heightKeywords = {
  ...common,
  screen: "100vh",
  svh: "100svh",
  lvh: "100lvh",
  dvh: "100dvh",
  lh: "1lh",
};

function sizingHandler(properties, keywords, extra) {
  return ({ value, modifier }, ctx) => {
    if (!value) return null;
    let resolved = fraction(value, modifier);
    if (resolved === null && modifier) return null;
    if (resolved === null && extra) resolved = extra(value, ctx);
    if (resolved === null) resolved = spacing(ctx.theme, value, { keywords });
    if (resolved === null || resolved === undefined) return null;
    return Object.fromEntries(properties.map((property) => [property, resolved]));
  };
}

const containerSize = (value, { theme }) =>
  value.arbitrary ? null : theme.containers?.[value.value] ?? null;

const fractionKeys = ["1/2", "1/3", "2/3", "1/4", "3/4", "1/5", "2/5", "1/6", "5/6", "1/12"];

export function registerSizing(api) {
  api.functional("size", sizingHandler(["width", "height"], common), {
    suggest: (theme) => [...spacingKeys(theme), ...Object.keys(common), ...fractionKeys],
  });

  api.functional("h", sizingHandler(["height"], heightKeywords), {
    suggest: (theme) => [...spacingKeys(theme), ...Object.keys(heightKeywords), ...fractionKeys],
  });

  api.functional("max-h", sizingHandler(["max-height"], { ...heightKeywords, none: "none" }), {
    suggest: (theme) => [...spacingKeys(theme), "none", "full", "screen"],
  });

  api.functional("min-h", sizingHandler(["min-height"], heightKeywords), {
    suggest: ["0", "full", "screen", "dvh", "fit"],
  });

  api.functional("w", sizingHandler(["width"], widthKeywords, containerSize), {
    suggest: (theme) => [...spacingKeys(theme), ...Object.keys(widthKeywords), ...fractionKeys],
  });

  api.functional("min-w", sizingHandler(["min-width"], widthKeywords, containerSize), {
    suggest: ["0", "full", "min", "max", "fit"],
  });

  api.functional(
    "max-w",
    sizingHandler(["max-width"], { ...widthKeywords, none: "none" }, (value, { theme }) => {
      if (value.arbitrary) return null;
      if (value.value.startsWith("screen-")) return theme.screens[value.value.slice(7)] ?? null;
      return theme.maxWidth[value.value] ?? null;
    }),
    { suggest: (theme) => [...Object.keys(theme.maxWidth), "full", "screen-md", "screen-xl"] },
  );
}
