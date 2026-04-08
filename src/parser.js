import { propertyMap } from "./config/propertyMap.js";

export function parse(className) {
  const withoutPrefix = className.slice(5);
  const parts = withoutPrefix.split("-");

  if (parts.length < 2) return null;

  for (let i = 1; i < parts.length; i++) {
    const property = parts.slice(0, i).join("-");
    const value = parts.slice(i).join("-");

    if (propertyMap[property] !== undefined) {
      return { property, value };
    }
  }
  return null;
}



