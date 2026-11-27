import { readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const IGNORED = new Set(["node_modules", ".git", ".hg", ".svn", "dist", "site-dist", ".next", ".turbo", ".cache"]);

function expandBraces(pattern) {
  const match = /\{([^{}]*)\}/.exec(pattern);
  if (!match) return [pattern];
  const [whole, body] = match;
  return body
    .split(",")
    .flatMap((part) => expandBraces(pattern.replace(whole, part)));
}

export function globToRegExp(pattern) {
  let source = "";
  for (let index = 0; index < pattern.length; index++) {
    const char = pattern[index];
    if (char === "*") {
      if (pattern[index + 1] === "*") {
        const slash = pattern[index + 2] === "/";
        source += slash ? "(?:.*/)?" : ".*";
        index += slash ? 2 : 1;
      } else {
        source += "[^/]*";
      }
    } else if (char === "?") {
      source += "[^/]";
    } else if (".+^$()|[]\\".includes(char)) {
      source += `\\${char}`;
    } else {
      source += char;
    }
  }
  return new RegExp(`^${source}$`);
}

function baseOf(pattern) {
  const segments = pattern.split("/");
  const base = [];
  for (const segment of segments) {
    if (/[*?{[]/.test(segment)) break;
    base.push(segment);
  }
  return base.join("/") || ".";
}

function walk(directory, visit) {
  let entries;
  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (IGNORED.has(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path, visit);
    else if (entry.isFile()) visit(path);
  }
}

export function matchFiles(patterns, cwd = process.cwd()) {
  const files = new Set();
  const expanded = patterns.flatMap((pattern) => expandBraces(pattern.replace(/\\/g, "/").replace(/^\.\//, "")));

  for (const pattern of expanded) {
    const negated = pattern.startsWith("!");
    if (negated) continue;
    const base = baseOf(pattern);
    const absoluteBase = resolve(cwd, base);
    let stats;
    try {
      stats = statSync(absoluteBase);
    } catch {
      continue;
    }
    if (stats.isFile()) {
      files.add(absoluteBase);
      continue;
    }
    const matcher = globToRegExp(pattern);
    walk(absoluteBase, (file) => {
      const path = relative(cwd, file).split(sep).join("/");
      if (matcher.test(path)) files.add(file);
    });
  }

  const negations = expanded.filter((pattern) => pattern.startsWith("!")).map((pattern) => globToRegExp(pattern.slice(1)));
  return [...files].filter((file) => {
    const path = relative(cwd, file).split(sep).join("/");
    return !negations.some((matcher) => matcher.test(path));
  });
}
