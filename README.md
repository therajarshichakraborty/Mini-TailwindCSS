<div align="center">

<img src="site/public/favicon.svg" alt="Mini Tailwind logo" width="64" height="64" />

<img src=".github/assets/hero.jpg" alt="Mini Tailwind: Tailwind syntax, zero build step" width="100%" />

# Mini Tailwind

**A Tailwind-compatible, just-in-time utility CSS engine.**
Drop in one script tag for the browser, or compile static CSS with a zero-dependency CLI.

[![npm version](https://img.shields.io/npm/v/mini-tailwind-cli?color=7460fa&label=npm)](https://www.npmjs.com/package/mini-tailwind-cli)
[![npm downloads](https://img.shields.io/npm/dm/mini-tailwind-cli?color=7460fa)](https://www.npmjs.com/package/mini-tailwind-cli)
[![CI](https://github.com/therajarshichakraborty/Mini-TailwindCSS/actions/workflows/ci.yml/badge.svg)](https://github.com/therajarshichakraborty/Mini-TailwindCSS/actions/workflows/ci.yml)
[![gzip size](https://img.shields.io/badge/gzip-24%20kB-7460fa)](https://cdn.jsdelivr.net/npm/mini-tailwind-cli@2/dist/mini-tailwind.min.js)
[![dependencies](https://img.shields.io/badge/dependencies-0-7460fa)](package.json)
[![license](https://img.shields.io/npm/l/mini-tailwind-cli?color=7460fa)](LICENSE)

[**Website**](https://therajarshichakraborty.github.io/Mini-TailwindCSS/) ·
[**Playground**](https://therajarshichakraborty.github.io/Mini-TailwindCSS/#playground) ·
[**Utility explorer**](https://therajarshichakraborty.github.io/Mini-TailwindCSS/#explorer) ·
[**npm**](https://www.npmjs.com/package/mini-tailwind-cli) ·
[**Changelog**](CHANGELOG.md)

</div>

---

## Table of contents

- [Why Mini Tailwind](#why-mini-tailwind)
- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Class syntax](#class-syntax)
- [Variants](#variants)
- [Utilities](#utilities)
- [Configuration](#configuration)
- [CLI reference](#cli-reference)
- [Browser runtime API](#browser-runtime-api)
- [JavaScript API](#javascript-api)
- [How it works](#how-it-works)
- [Differences from Tailwind CSS](#differences-from-tailwind-css)
- [Project structure](#project-structure)
- [Development](#development)
- [Browser support](#browser-support)
- [License](#license)

## Why Mini Tailwind

| | |
| --- | --- |
| **The syntax you already know** | `md:hover:bg-sky-500/50`, `w-[calc(100%-2rem)]`, `group-hover/card:block`, `data-[state=open]:rotate-180`, `@lg:grid-cols-3`, `!font-bold`, `-mt-4`. If it works in Tailwind, it almost certainly works here. |
| **Zero build step** | One `<script>` tag. A `MutationObserver` picks up every class the moment it appears in the DOM, including classes added later by your framework. |
| **Or a real build** | The `mini-tailwind` CLI scans your files and writes a static, minified stylesheet containing only the CSS you used. No runtime JavaScript in production. |
| **Tiny and dependency free** | The whole browser runtime is about 24 kB gzipped. The npm package has zero runtime dependencies. |
| **Deterministic output** | Rules are ordered by variant, breakpoint and utility cascade position, so `md:p-8` beats `p-4` and `px-2` beats `p` in exactly the cases you expect. |
| **Built to extend** | Theme `extend`, prefixes, important strategies, safelists, blocklists, plugins, `@apply` and `theme()`. |

## Screenshots

The project website is styled **entirely** by Mini Tailwind with a clean white canvas, Bricolage and Inter typography, gradient accents and a GitHub light code theme. Every card is interactive and every interaction compiles new classes live.

<table>
  <tr>
    <td width="50%"><img src=".github/assets/compiler.jpg" alt="Live compiler typing classes and showing generated CSS" /><br /><sub><b>Live compiler.</b> Type classes and see the rendered result and the exact CSS.</sub></td>
    <td width="50%"><img src=".github/assets/features.jpg" alt="Interactive feature cards" /><br /><sub><b>Interactive features.</b> Container queries, arbitrary values and opacity modifiers.</sub></td>
  </tr>
  <tr>
    <td><img src=".github/assets/playground.jpg" alt="Playground with editor and responsive preview" /><br /><sub><b>Playground.</b> Presets, device widths, shareable links and CSS export.</sub></td>
    <td><img src=".github/assets/explorer.jpg" alt="Searchable utility explorer" /><br /><sub><b>Utility explorer.</b> Search nearly 10,000 utilities or type any candidate.</sub></td>
  </tr>
  <tr>
    <td><img src=".github/assets/showcase.jpg" alt="Showcase of real interface components" /><br /><sub><b>Showcase.</b> Real components built with nothing but classes.</sub></td>
    <td><img src=".github/assets/palette.jpg" alt="Full color palette" /><br /><sub><b>Palette.</b> 22 hues by 11 shades, click to copy.</sub></td>
  </tr>
  <tr>
    <td><img src=".github/assets/install.jpg" alt="Install guide with CDN, CLI, config, @apply and API tabs" /><br /><sub><b>Install guide.</b> CDN, CLI, config, @apply and the JavaScript API.</sub></td>
    <td align="center"><img src=".github/assets/mobile.jpg" alt="Mobile layout" width="300" /><br /><sub><b>Fully responsive</b> down to small phones.</sub></td>
  </tr>
</table>

## Quick start

### 1. CDN (no install)

Paste one line into any HTML page. Best for prototypes, demos, CMS content and CodePen.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <script src="https://cdn.jsdelivr.net/npm/mini-tailwind-cli@2/dist/mini-tailwind.min.js"></script>
  </head>
  <body class="grid min-h-screen place-items-center bg-zinc-950">
    <h1 class="text-5xl font-bold tracking-tight text-white md:text-7xl">Hello, world</h1>
  </body>
</html>
```

Also available from unpkg: `https://unpkg.com/mini-tailwind-cli@2`.

> [!TIP]
> Load the script in `<head>`. The observer starts before the body is parsed, so styles are generated before the first paint.

### 2. CLI (recommended for production)

```bash
npm install -D mini-tailwind-cli

npx mini-tailwind init
npx mini-tailwind build -c "src/**/*.{html,js,jsx,tsx}" -o dist/app.css --minify
```

Then link the generated file:

```html
<link rel="stylesheet" href="/dist/app.css" />
```

Add it to your scripts so it runs alongside your dev server:

```json
{
  "scripts": {
    "css": "mini-tailwind build -i src/app.css -o dist/app.css --watch",
    "css:build": "mini-tailwind build -i src/app.css -o dist/app.css --minify"
  }
}
```

### 3. JavaScript API

```js
import { createEngine } from "mini-tailwind-cli";

const engine = createEngine({ darkMode: "class" });
const css = engine.generate(["p-4", "md:flex", "bg-sky-500/50"], { minify: true });
```

CommonJS works too: `const { createEngine } = require("mini-tailwind-cli");`

## Class syntax

```
[variant:]...[variant:][!][-]utility[-value][/modifier][!]
```

| Feature | Example | Output |
| --- | --- | --- |
| Theme value | `p-4` | `padding: 1rem` |
| Any spacing step | `p-13` | `padding: 3.25rem` |
| Fraction | `w-2/3` | `width: 66.6667%` |
| Negative | `-mt-4` | `margin-top: -1rem` |
| Opacity modifier | `bg-sky-500/40` | `background-color: rgb(14 165 233 / 0.4)` |
| Arbitrary opacity | `bg-black/[.35]` | `background-color: rgb(0 0 0 / .35)` |
| Line-height modifier | `text-lg/7` | `font-size: 1.125rem; line-height: 1.75rem` |
| Arbitrary value | `w-[calc(100%-2rem)]` | `width: calc(100% - 2rem)` |
| Spaces in values | `grid-cols-[1fr_auto]` | `grid-template-columns: 1fr auto` |
| Type hint | `text-[length:var(--size)]` | `font-size: var(--size)` |
| CSS variable shorthand | `bg-(--brand)` | `background-color: var(--brand)` |
| Arbitrary property | `[mask-type:luminance]` | `mask-type: luminance` |
| Important | `!font-bold` or `font-bold!` | `font-weight: 700 !important` |

Math inside `calc()`, `min()`, `max()` and `clamp()` is normalized automatically, so `calc(100%-2rem)` becomes valid CSS.

## Variants

Variants stack from left to right and can be combined freely: `md:dark:hover:text-white`.

| Category | Variants |
| --- | --- |
| Interaction | `hover` `focus` `focus-visible` `focus-within` `active` `visited` `target` |
| Form state | `disabled` `enabled` `checked` `indeterminate` `default` `required` `optional` `valid` `invalid` `user-valid` `user-invalid` `in-range` `out-of-range` `placeholder-shown` `autofill` `read-only` |
| Structure | `first` `last` `only` `odd` `even` `first-of-type` `last-of-type` `only-of-type` `empty` `nth-3` `nth-[2n+1]` `nth-last-2` `*` `**` |
| Pseudo elements | `before` `after` `placeholder` `file` `marker` `selection` `first-line` `first-letter` `backdrop` |
| Parent and sibling | `group-*` `group-*/name` `group-[.is-open]` `peer-*` `peer-*/name` `in-*` `has-*` `has-[img]` `not-*` `not-[.active]` |
| Attributes | `aria-checked` `aria-[sort=ascending]` `data-active` `data-[state=open]` `open` `inert` `rtl` `ltr` |
| Responsive | `sm` `md` `lg` `xl` `2xl` `max-sm` ... `max-2xl` `min-[900px]` `max-[600px]` |
| Container queries | `@container` `@container/sidebar` `@sm` ... `@7xl` `@max-md` `@[500px]` `@md/sidebar` |
| Media and features | `dark` `motion-safe` `motion-reduce` `contrast-more` `contrast-less` `forced-colors` `print` `portrait` `landscape` `pointer-fine` `pointer-coarse` `supports-[display:grid]` `starting` |
| Arbitrary | `[&>svg]:size-4` `[&_p]:mt-2` `[.theme-x_&]:hidden` `[@media(any-hover:hover)]:underline` |

## Utilities

Mini Tailwind ships nearly **10,000** named utilities plus unlimited arbitrary values. Browse them all in the [utility explorer](https://therajarshichakraborty.github.io/Mini-TailwindCSS/#explorer).

| Group | Highlights |
| --- | --- |
| Layout | `container` `block` `flex` `grid` `hidden` `contents` `sr-only` `static` `relative` `absolute` `fixed` `sticky` `inset-*` `top-*` `z-*` `float-*` `clear-*` `isolate` `overflow-*` `overscroll-*` `object-*` `aspect-*` `columns-*` `box-*` `break-*` |
| Flexbox and grid | `flex-*` `grow` `shrink` `basis-*` `order-*` `grid-cols-*` `grid-rows-*` `col-span-*` `row-start-*` `auto-cols-*` `grid-flow-*` `gap-*` `justify-*` `items-*` `content-*` `self-*` `place-*` |
| Spacing | `p-*` `px-*` `py-*` `ps-*` `pe-*` `pt-*` ... `m-*` `mx-auto` `-m-*` `space-x-*` `space-y-*` |
| Sizing | `w-*` `h-*` `size-*` `min-w-*` `max-w-*` `min-h-*` `max-h-*` including fractions, `screen`, `dvh`, `svw`, `min`, `max`, `fit` and container sizes like `max-w-7xl` |
| Typography | `font-*` `text-*` `leading-*` `tracking-*` `truncate` `line-clamp-*` `text-balance` `text-pretty` `uppercase` `italic` `tabular-nums` `underline` `decoration-*` `underline-offset-*` `indent-*` `align-*` `whitespace-*` `break-*` `hyphens-*` `list-*` `text-shadow-*` |
| Backgrounds | `bg-{color}` `bg-[url(...)]` `bg-gradient-to-*` `bg-linear-*` `bg-radial` `bg-conic` `from-*` `via-*` `to-*` `bg-cover` `bg-center` `bg-no-repeat` `bg-fixed` `bg-clip-text` `bg-blend-*` |
| Borders | `rounded-*` `border-*` `border-{side}-*` `border-dashed` `divide-*` `outline-*` `outline-offset-*` `ring-*` `ring-offset-*` `ring-inset` |
| Effects | `shadow-*` `shadow-{color}` `opacity-*` `mix-blend-*` |
| Filters | `blur-*` `brightness-*` `contrast-*` `grayscale` `hue-rotate-*` `invert` `saturate-*` `sepia` `drop-shadow-*` `backdrop-*` |
| Transforms | `translate-*` `rotate-*` `scale-*` `skew-*` `origin-*` `transform-gpu` `perspective-*` `backface-*` |
| Motion | `transition-*` `duration-*` `ease-*` `delay-*` `animate-spin` `animate-ping` `animate-pulse` `animate-bounce` |
| Interactivity | `cursor-*` `select-*` `pointer-events-*` `resize-*` `touch-*` `snap-*` `scroll-m-*` `scroll-p-*` `scroll-smooth` `accent-*` `caret-*` `appearance-*` `will-change-*` `scheme-*` `field-sizing-*` |
| SVG | `fill-*` `stroke-*` `stroke-{width}` |

The full Tailwind color palette is included: `slate` `gray` `zinc` `neutral` `stone` `red` `orange` `amber` `yellow` `lime` `green` `emerald` `teal` `cyan` `sky` `blue` `indigo` `violet` `purple` `fuchsia` `pink` `rose`, each from `50` to `950`, plus `black`, `white`, `transparent`, `current` and `inherit`.

## Configuration

The same config object works for the CLI (`mini-tailwind.config.js`), the browser runtime and the JavaScript API.

```js
export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}"],
  darkMode: "class",
  prefix: "",
  important: false,
  preflight: true,
  safelist: ["bg-red-500", "text-3xl"],
  blocklist: ["container"],
  theme: {
    screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: {
        brand: { DEFAULT: "#7460fa", 50: "#f1f0ff", 500: "#7460fa", 900: "#3b2a86" },
        surface: "var(--surface)",
      },
      spacing: { 18: "4.5rem" },
      fontFamily: { display: '"Bricolage Grotesque", sans-serif' },
      animation: { marquee: "marquee 30s linear infinite" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
    },
  },
  plugins: [
    (api) => {
      api.static("content-auto", { "content-visibility": "auto" });
      api.functional("tab", ({ value }) => (value ? { "tab-size": value.value } : null));
    },
  ],
};
```

| Option | Default | Description |
| --- | --- | --- |
| `content` | `[]` | Globs scanned by the CLI. Supports `**`, `*`, `?`, `{a,b}` and `!negation`. `node_modules` and `.git` are always skipped. |
| `darkMode` | `"media"` | `"media"` uses `prefers-color-scheme`. `"class"` or `"selector"` uses `.dark`. `["selector", "[data-theme=dark]"]` uses a custom selector. |
| `prefix` | `""` | Prefix every utility, for example `"tw-"` gives `tw-p-4` and `md:tw-flex`. |
| `important` | `false` | `true` adds `!important` to every declaration. A selector such as `"#app"` scopes every rule under it instead. |
| `preflight` | `true` | Include the modern CSS reset. |
| `safelist` | `[]` | Classes that are always generated. |
| `blocklist` | `[]` | Classes that are never generated. |
| `theme` | defaults | Keys at the top level **replace** a scale. Keys inside `theme.extend` **merge** with it. |
| `plugins` | `[]` | Functions that receive the utility registry and can add `static` or `functional` utilities. |

## CLI reference

```
mini-tailwind build [options]
mini-tailwind init [--force]
mini-tailwind --version
mini-tailwind --help
```

| Flag | Description |
| --- | --- |
| `-c, --content <glob>` | Files to scan. Repeatable and comma separated. Falls back to `content` from the config. |
| `-i, --input <file>` | Input CSS. Supports `@tailwind base;`, `@tailwind utilities;`, `@import "tailwindcss";`, `@apply` and `theme()`. |
| `-o, --output <file>` | Output file. Prints to stdout when omitted. |
| `--config <file>` | Config path. Defaults to `mini-tailwind.config.{js,mjs,cjs,json}`. |
| `-m, --minify` | Minify the output. |
| `-w, --watch` | Rebuild on every change. |
| `--no-preflight` | Skip the reset styles. |

The binary is also available under the short alias `mtw`.

### Input CSS with `@apply`

```css
@tailwind base;
@tailwind utilities;

.btn {
  @apply inline-flex items-center rounded-xl px-4 py-2 font-medium;
  @apply bg-brand-500 text-white hover:bg-brand-600 focus-visible:ring-2;
}

.card {
  border-color: theme(colors.zinc.200);
}
```

Plain utilities are inlined into the rule. Variant utilities such as `hover:bg-brand-600` are emitted as separate rules (`.btn:hover { ... }`) directly after it.

## Browser runtime API

The CDN build registers a global `window.miniTailwind`.

```html
<script>
  window.miniTailwind = { config: { darkMode: "class", theme: { extend: { colors: { brand: "#7460fa" } } } } };
</script>
<script src="https://cdn.jsdelivr.net/npm/mini-tailwind-cli@2/dist/mini-tailwind.min.js"></script>
```

Other ways to configure it:

```html
<script src=".../mini-tailwind.min.js" data-dark-mode="class" data-preflight="false" data-prefix="tw-"></script>

<script type="mini-tailwind/config">
  { "darkMode": "class", "theme": { "extend": { "colors": { "brand": "#7460fa" } } } }
</script>

<style type="text/mini-tailwind">
  .btn { @apply rounded-lg bg-brand px-4 py-2 text-white hover:opacity-90; }
</style>
```

| Member | Description |
| --- | --- |
| `miniTailwind.config` | Read or assign the config. Assigning rebuilds everything with the new theme. |
| `miniTailwind.refresh()` | Rescan the document and rebuild. |
| `miniTailwind.generate(classes, options)` | Compile a list of classes to a CSS string. |
| `miniTailwind.compile(candidate)` | Inspect the rules for a single class, or `null` if it is not a utility. |
| `miniTailwind.classList()` | Every named utility the engine knows. |
| `miniTailwind.stats` | `{ classes, rules, bytes, duration, initialDuration, builds }` |
| `miniTailwind.onBuild(fn)` | Subscribe to builds. Returns an unsubscribe function. |
| `miniTailwind.destroy()` | Stop observing and remove the generated stylesheet. |

The runtime sets `data-mini-tailwind-ready` on `<html>` after the first build, which you can use to avoid a flash of unstyled content:

```css
html:not([data-mini-tailwind-ready]) body { opacity: 0; }
```

## JavaScript API

```js
import { createEngine, defaultTheme, palette, extractCandidates } from "mini-tailwind-cli";

const engine = createEngine(config);
```

| Method | Returns |
| --- | --- |
| `engine.generate(candidates, { minify, preflight, detailed })` | CSS string, or `{ css, matched, ruleCount }` when `detailed` is true |
| `engine.processCss(input, candidates, { minify, preflight })` | CSS with directives, `@apply` and `theme()` resolved |
| `engine.compile(candidate)` | `{ raw, rules, uses, globals }` or `null` |
| `engine.isValid(candidate)` | `boolean` |
| `engine.extract(content)` | `Set` of candidate tokens found in any text |
| `engine.classList()` | `string[]` of named utilities |
| `engine.variantNames()` | `string[]` of static variant names |

Also exported: `resolveConfig`, `deepMerge`, `flattenColors`, `defaultTheme`, `palette`, `paletteNames`, `shadeScale`, `parseCandidate`, `extractCandidates`, `escapeClassName`, `preflight` and `version`.

## How it works

```mermaid
flowchart LR
  A["DOM / source files"] -->|MutationObserver or CLI scan| B["Extract candidates"]
  B --> C["Parse<br/>variants, !, -, value, /modifier"]
  C --> D["Resolve utility<br/>static map, then longest functional root"]
  C --> E["Resolve variants<br/>selectors and at-rules"]
  D --> F["Rules"]
  E --> F
  F --> G["Sort<br/>media rank, variant mask, cascade order"]
  G --> H["Group at-rules and stringify"]
  H --> I["style tag or .css file"]
```

1. **Extract.** The runtime collects class tokens from the DOM and watches for changes. The CLI tokenizes every matched file, so classes inside JSX, Vue templates or strings are found too.
2. **Parse.** `md:hover:!-translate-x-1/2` becomes variants `["md", "hover"]`, important, negative, base `translate-x-1` and modifier `2`. Splitting respects brackets and parentheses, so `bg-[url(a:b)]` stays intact.
3. **Resolve.** Static utilities are a direct lookup. Functional utilities are matched from the longest root down (`border-x-red-500` tries `border-x-red`, then `border-x`), and every handler registered for that root gets a turn, so `text-lg` and `text-red-500` resolve to different properties.
4. **Variants.** Selector variants are nested left to right with `&` substitution. At-rule variants collect media, supports and container queries.
5. **Order.** Every rule gets a sort key of media rank (breakpoints in ascending order), a bitmask of its variants and the registration order of its utility. This reproduces Tailwind's cascade, so overrides behave the same.
6. **Emit.** Rules that share at-rules are grouped into one block. Base custom properties for transforms, shadows, filters and gradients are emitted only for features that were actually used.

Every compiled candidate is cached, so incremental rebuilds in the browser only sort and stringify.

## Differences from Tailwind CSS

Mini Tailwind is an independent implementation inspired by [Tailwind CSS](https://tailwindcss.com). It is not affiliated with Tailwind Labs and does not use any of its code.

- Internal custom properties are named `--mt-*` instead of `--tw-*`.
- `@layer`, `@variant`, `@utility`, `@theme` and `@config` directives are not supported. Use the config file and plugins instead.
- `space-x-reverse`, `divide-x-reverse` and the typography and forms plugins are not included.
- `theme()` resolves dotted paths but does not apply opacity modifiers.
- Colors use hex values from the v3 palette, and opacity modifiers produce `rgb()` or `color-mix()`.

## Project structure

```
mini-tailwind/
├── bin/
│   └── mini-tailwind.js       CLI entry
├── src/
│   ├── core/
│   │   ├── engine.js          compile, sort, emit, @apply, theme()
│   │   ├── parser.js          candidate parsing and extraction
│   │   ├── variants.js        selector and at-rule variants
│   │   ├── registry.js        ordered utility registry
│   │   ├── config.js          config resolution and color flattening
│   │   ├── theme.js           default design tokens
│   │   ├── palette.js         22 hues by 11 shades
│   │   ├── preflight.js       reset and base variables
│   │   ├── values.js          arbitrary values, math, alpha
│   │   └── escape.js          selector escaping and splitting
│   ├── utilities/             one module per utility group
│   ├── runtime/index.js       browser runtime
│   ├── cli/                   CLI and glob matcher
│   └── index.js               public API
├── site/                      landing page, styled by the engine itself
├── test/                      node:test suites
└── rollup.config.js           CDN, ESM and CommonJS bundles
```

## Development

Requires Node.js 20 or newer.

```bash
git clone https://github.com/therajarshichakraborty/Mini-TailwindCSS.git
cd Mini-TailwindCSS
npm install
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Landing page with hot reload at `http://localhost:5173` |
| `npm test` | Run the test suite with the built-in Node test runner |
| `npm run build` | Build the `dist/` bundles for the CDN, ESM and CommonJS |
| `npm run build:site` | Build the website into `site-dist/` |

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines and [RELEASING.md](RELEASING.md) for the publishing checklist.

## Browser support

The runtime and the generated CSS target all evergreen browsers: Chrome, Edge, Firefox and Safari from the last two years. Opacity modifiers on CSS variables use `color-mix()`, and container query variants use `@container`, both of which are supported in every current browser.

## License

[MIT](LICENSE) © Rajarshi Chakraborty

Photography on the website by contributors on [Unsplash](https://unsplash.com). Inspired by the excellent work of the Tailwind CSS team.
