import { propertyMap, categoryGroups } from "./config/propertyMap.js";

const colors = categoryGroups.colors;

const keywords = [
  "auto",
  "none",
  "inherit",
  "initial",   
  "unset",
  "normal",
  "bold",
  "italic",
  "hidden",
  "visible",
  "flex",
  "grid",
  "block",
  "inline",
  "absolute",
  "relative",
  "fixed",
  "sticky",
  "static",
  "top",
  "bottom",
  "left",
  "right",
  "center",
  "wrap",
  "nowrap",
  "pointer",
  "default",
  "row",
  "column",
  "row-reverse",
  "column-reverse",
  "transparent",
  "currentColor",
  "full",
  "fit",
  "min",
  "max",
  "underline",
  "start",
  "end",
  "stretch",
  "baseline",
  "scroll",
];

function alreadyHasUnit(value) {
  return /(%|px|em|rem|vh|vw|vmin|vmax|ch|fr|deg|ms|s)$/.test(value);
}

function getFinalValue(value) {
  if (colors[value] !== undefined) return colors[value];
  if (alreadyHasUnit(value)) return value;
  if (keywords.includes(value)) return value;
  if (/^\d+(\.\d+)?$/.test(value)) return value + "px";
  return value;
}

export function applyStyle(element, parsed) {
  if (!parsed) return;

  const cssProperty = propertyMap[parsed.property];
  if (!cssProperty) return;

  const finalValue = getFinalValue(parsed.value);

  if (Array.isArray(cssProperty)) {
    cssProperty.forEach((prop) => {
      element.style[prop] = finalValue;
    });
  } else {
    element.style[cssProperty] = finalValue;
  }
}

