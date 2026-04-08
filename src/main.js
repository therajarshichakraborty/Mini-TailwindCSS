import { scan } from "./scanner.js";
import { parse } from "./parser.js";
import { applyStyle } from "./apply.js";

function run() {
  scan().forEach(function (item) {
    applyStyle(item.element, parse(item.className));
  });
}

export { scan } from "./scanner.js";
export { parse } from "./parser.js";
export { applyStyle } from "./apply.js";
export { propertyMap, categoryGroups } from "./config/propertyMap.js";
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", run);
} else {
  run();
}
