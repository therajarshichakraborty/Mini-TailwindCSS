import { createEngine } from "../src/index.js";

export const engine = createEngine({ darkMode: "class" });

export function css(classes, config) {
  const instance = config ? createEngine(config) : engine;
  return instance.generate(classes.split(/\s+/).filter(Boolean), { preflight: false, minify: true });
}

export function rule(candidate, config) {
  const output = css(candidate, config);
  return output.replace(/^\*, ::before, ::after, ::backdrop\{[^}]*\}/, "").replace(/^::before, ::after\{[^}]*\}/, "");
}
