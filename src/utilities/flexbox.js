import { fraction, integer, number, spacing, spacingKeys } from "./helpers.js";

export function registerFlex(api) {
  api.statics("flex", "flex", {
    1: "1 1 0%",
    auto: "1 1 auto",
    initial: "0 1 auto",
    none: "none",
  });
  api.functional("flex", ({ value, modifier }) => {
    if (!value) return null;
    if (value.arbitrary) return { flex: value.value };
    const ratio = fraction(value, modifier);
    if (ratio) return { flex: `${ratio}` };
    if (/^\d+$/.test(value.value)) return { flex: value.value };
    return null;
  });

  for (const [root, property] of [
    ["shrink", "flex-shrink"],
    ["grow", "flex-grow"],
  ]) {
    api.functional(
      root,
      ({ value }) => {
        if (!value) return { [property]: "1" };
        const resolved = number(value);
        return resolved === null ? null : { [property]: resolved };
      },
      { bare: true, suggest: ["0"] },
    );
  }

  api.functional(
    "basis",
    ({ value, modifier }, { theme }) => {
      const resolved =
        fraction(value, modifier) ??
        (value && !value.arbitrary ? theme.containers?.[value.value] : null) ??
        spacing(theme, value, { keywords: { auto: "auto", full: "100%" } });
      return resolved ? { "flex-basis": resolved } : null;
    },
    { suggest: (theme) => [...spacingKeys(theme), "auto", "full", "1/2", "1/3"] },
  );

  api.statics("table", "table-layout", { auto: "auto", fixed: "fixed" });
  api.statics("caption", "caption-side", { top: "top", bottom: "bottom" });
  api.statics("border", "border-collapse", { collapse: "collapse", separate: "separate" });
}

export function registerGrid(api) {
  api.statics("grid-flow", "grid-auto-flow", {
    row: "row",
    col: "column",
    dense: "dense",
    "row-dense": "row dense",
    "col-dense": "column dense",
  });

  for (const [root, property] of [
    ["auto-cols", "grid-auto-columns"],
    ["auto-rows", "grid-auto-rows"],
  ]) {
    api.functional(
      root,
      ({ value }) => {
        const keywords = { auto: "auto", min: "min-content", max: "max-content", fr: "minmax(0, 1fr)" };
        if (!value) return null;
        const resolved = value.arbitrary ? value.value : keywords[value.value];
        return resolved ? { [property]: resolved } : null;
      },
      { suggest: ["auto", "min", "max", "fr"] },
    );
  }

  for (const [root, property] of [
    ["grid-cols", "grid-template-columns"],
    ["grid-rows", "grid-template-rows"],
  ]) {
    api.functional(
      root,
      ({ value }) => {
        if (!value) return null;
        if (value.arbitrary) return { [property]: value.value };
        if (value.value === "none") return { [property]: "none" };
        if (value.value === "subgrid") return { [property]: "subgrid" };
        const count = integer(value);
        return count ? { [property]: `repeat(${count}, minmax(0, 1fr))` } : null;
      },
      { suggest: ["1", "2", "3", "4", "5", "6", "12", "none", "subgrid"] },
    );
  }

  api.statics("flex", "flex-direction", {
    row: "row",
    "row-reverse": "row-reverse",
    col: "column",
    "col-reverse": "column-reverse",
  });
  api.statics("flex", "flex-wrap", { wrap: "wrap", "wrap-reverse": "wrap-reverse", nowrap: "nowrap" });

  const distribution = {
    center: "center",
    start: "start",
    end: "end",
    between: "space-between",
    around: "space-around",
    evenly: "space-evenly",
    baseline: "baseline",
    stretch: "stretch",
  };
  const alignment = { start: "start", end: "end", center: "center", stretch: "stretch", baseline: "baseline" };

  api.statics("place-content", "place-content", distribution);
  api.statics("place-items", "place-items", alignment);
  api.statics("content", "align-content", { normal: "normal", ...distribution, start: "flex-start", end: "flex-end" });
  api.statics("items", "align-items", {
    start: "flex-start",
    end: "flex-end",
    center: "center",
    baseline: "baseline",
    "baseline-last": "last baseline",
    stretch: "stretch",
  });
  api.statics("justify", "justify-content", {
    normal: "normal",
    start: "flex-start",
    end: "flex-end",
    center: "center",
    between: "space-between",
    around: "space-around",
    evenly: "space-evenly",
    stretch: "stretch",
  });
  api.statics("justify-items", "justify-items", { start: "start", end: "end", center: "center", stretch: "stretch" });
}

export function registerSelfAlignment(api) {
  api.statics("place-self", "place-self", { auto: "auto", start: "start", end: "end", center: "center", stretch: "stretch" });
  api.statics("self", "align-self", {
    auto: "auto",
    start: "flex-start",
    end: "flex-end",
    center: "center",
    stretch: "stretch",
    baseline: "baseline",
  });
  api.statics("justify-self", "justify-self", { auto: "auto", start: "start", end: "end", center: "center", stretch: "stretch" });
}
