import { existsSync, mkdirSync, readFileSync, watch, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createEngine } from "../core/engine.js";
import { extractCandidates } from "../core/parser.js";
import { version } from "../version.js";
import { matchFiles } from "./glob.js";

const CONFIG_FILES = [
  "mini-tailwind.config.js",
  "mini-tailwind.config.mjs",
  "mini-tailwind.config.cjs",
  "mini-tailwind.config.json",
];

const color = (code) => (text) => (process.stdout.isTTY && !process.env.NO_COLOR ? `\x1b[${code}m${text}\x1b[0m` : text);
const dim = color("2");
const bold = color("1");
const cyan = color("36");
const green = color("32");
const red = color("31");

const HELP = `
${bold("mini-tailwind")} ${dim(`v${version}`)}
A Tailwind-compatible JIT utility CSS engine.

${bold("Usage")}
  mini-tailwind build [options]
  mini-tailwind init [--force]

${bold("Build options")}
  -c, --content <glob>    Files to scan for class names (repeatable, comma separated)
  -i, --input <file>      Input CSS with @tailwind / @apply / theme() directives
  -o, --output <file>     Where to write the CSS (defaults to stdout)
      --config <file>     Path to a config file
  -m, --minify            Minify the output
  -w, --watch             Rebuild when content or config changes
      --no-preflight      Skip the base reset styles

${bold("Examples")}
  ${cyan('mini-tailwind build -c "src/**/*.{html,js,jsx,tsx}" -o dist/styles.css --minify')}
  ${cyan("mini-tailwind build -i src/app.css -o dist/app.css --watch")}
`;

export function parseArgs(argv) {
  const [command = "help", ...rest] = argv;
  const options = { command, content: [], minify: false, watch: false, preflight: undefined, force: false };

  for (let index = 0; index < rest.length; index++) {
    const arg = rest[index];
    const next = () => {
      const value = rest[++index];
      if (value === undefined) throw new Error(`Missing value for ${arg}`);
      return value;
    };
    switch (arg) {
      case "-c":
      case "--content":
        options.content.push(...next().split(",").map((entry) => entry.trim()).filter(Boolean));
        break;
      case "-i":
      case "--input":
        options.input = next();
        break;
      case "-o":
      case "--output":
        options.output = next();
        break;
      case "--config":
        options.config = next();
        break;
      case "-m":
      case "--minify":
        options.minify = true;
        break;
      case "-w":
      case "--watch":
        options.watch = true;
        break;
      case "--no-preflight":
        options.preflight = false;
        break;
      case "--force":
        options.force = true;
        break;
      case "-h":
      case "--help":
        options.command = "help";
        break;
      default:
        throw new Error(`Unknown option ${arg}`);
    }
  }

  return options;
}

async function loadConfig(path, cwd) {
  const candidates = path ? [path] : CONFIG_FILES;
  for (const candidate of candidates) {
    const file = resolve(cwd, candidate);
    if (!existsSync(file)) continue;
    if (file.endsWith(".json")) return { file, config: JSON.parse(readFileSync(file, "utf8")) };
    const module = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
    return { file, config: module.default ?? module };
  }
  if (path) throw new Error(`Config file not found: ${path}`);
  return { file: null, config: {} };
}

export async function build(options, cwd = process.cwd()) {
  const start = performance.now();
  const { file: configFile, config } = await loadConfig(options.config, cwd);
  const patterns = options.content.length ? options.content : config.content ?? [];
  if (!patterns.length) throw new Error('No content to scan. Pass --content "src/**/*.html" or set `content` in your config.');

  const engine = createEngine({ ...config, minify: options.minify || config.minify });
  const files = matchFiles(patterns, cwd);
  const candidates = new Set();
  for (const file of files) {
    for (const token of extractCandidates(readFileSync(file, "utf8"))) candidates.add(token);
  }

  const preflight = options.preflight ?? config.preflight ?? true;
  let css;
  if (options.input) {
    const input = readFileSync(resolve(cwd, options.input), "utf8");
    css = engine.processCss(input, candidates, { minify: options.minify, preflight });
  } else {
    css = engine.generate(candidates, { minify: options.minify, preflight });
  }

  if (options.output) {
    const output = resolve(cwd, options.output);
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, `${css}\n`);
  }

  const matched = [...candidates].filter((candidate) => engine.isValid(candidate)).length;
  return { css, files, configFile, matched, duration: performance.now() - start };
}

function report(outcome, options) {
  const size = Buffer.byteLength(outcome.css);
  const kb = (size / 1024).toFixed(2);
  process.stderr.write(
    `${green("✓")} ${bold(`${outcome.matched} utilities`)} from ${outcome.files.length} files ${dim(`(${kb} kB, ${outcome.duration.toFixed(1)} ms)`)}${options.output ? ` ${dim("to")} ${cyan(options.output)}` : ""}\n`,
  );
}

function init(options, cwd) {
  const file = resolve(cwd, "mini-tailwind.config.js");
  if (existsSync(file) && !options.force) throw new Error("mini-tailwind.config.js already exists. Use --force to overwrite.");
  writeFileSync(
    file,
    `export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          500: "#6366f1",
          900: "#312e81",
        },
      },
    },
  },
};
`,
  );
  process.stderr.write(`${green("✓")} Created ${cyan("mini-tailwind.config.js")}\n`);
}

export async function run(argv = process.argv.slice(2), cwd = process.cwd()) {
  let options;
  try {
    options = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`${red("✗")} ${error.message}\n${HELP}`);
    return 1;
  }

  if (options.command === "help" || options.command === "--help" || options.command === "-h") {
    process.stdout.write(HELP);
    return 0;
  }

  if (options.command === "--version" || options.command === "-v" || options.command === "version") {
    process.stdout.write(`${version}\n`);
    return 0;
  }

  try {
    if (options.command === "init") {
      init(options, cwd);
      return 0;
    }

    if (options.command !== "build") throw new Error(`Unknown command "${options.command}"`);

    const outcome = await build(options, cwd);
    if (!options.output) process.stdout.write(`${outcome.css}\n`);
    report(outcome, options);

    if (options.watch) {
      process.stderr.write(dim("Watching for changes...\n"));
      let timer = null;
      const rebuild = () => {
        clearTimeout(timer);
        timer = setTimeout(async () => {
          try {
            report(await build(options, cwd), options);
          } catch (error) {
            process.stderr.write(`${red("✗")} ${error.message}\n`);
          }
        }, 40);
      };
      watch(cwd, { recursive: true }, (_, filename) => {
        if (!filename) return;
        const normalized = filename.split("\\").join("/");
        if (/(^|\/)(node_modules|\.git)\//.test(normalized)) return;
        if (options.output && resolve(cwd, normalized) === resolve(cwd, options.output)) return;
        rebuild();
      });
      return new Promise(() => {});
    }

    return 0;
  } catch (error) {
    process.stderr.write(`${red("✗")} ${error.message}\n`);
    return 1;
  }
}
