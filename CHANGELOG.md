# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-11-27

A complete rewrite. The package is now published as `mini-tailwind-cli`.

### Added

- Just-in-time engine that generates real CSS rules instead of inline styles.
- Tailwind-compatible class syntax with variants, arbitrary values, arbitrary properties, opacity and line-height modifiers, negative values and the important flag.
- More than 60 variants including `group-*`, `peer-*`, `has-*`, `not-*`, `aria-*`, `data-*`, `nth-*`, responsive, `max-*`, container queries, `supports-*`, motion, print and arbitrary selector variants.
- Nearly 10,000 named utilities across layout, flexbox, grid, spacing, sizing, typography, backgrounds, gradients, borders, rings, effects, filters, transforms, transitions, animation and interactivity.
- Full 22-hue color palette from 50 to 950.
- Modern preflight reset and on-demand base custom properties.
- Deterministic cascade ordering by breakpoint, variant and utility position.
- Browser runtime with `MutationObserver` driven incremental builds and the `window.miniTailwind` API.
- `mini-tailwind` CLI with `build`, `init`, `--watch`, `--minify` and input CSS support for `@tailwind`, `@apply` and `theme()`.
- Configuration with `theme.extend`, `prefix`, `important`, `darkMode`, `safelist`, `blocklist` and plugins.
- JavaScript API exported as ESM and CommonJS.
- Interactive website with a live compiler, playground, utility explorer and palette.

### Changed

- Classes no longer require the `chai-` prefix and use Tailwind naming, for example `bg-red-500` instead of `chai-bg-red-500`.

### Removed

- The inline-style engine and the camelCase property map from 1.x.

## [1.0.1]

- Initial inline-style engine published as `@chakrabortyrajarshi2005/chai-tailwind-css`.

[2.0.0]: https://github.com/therajarshichakraborty/Mini-TailwindCSS/releases/tag/v2.0.0
[1.0.1]: https://www.npmjs.com/package/@chakrabortyrajarshi2005/chai-tailwind-css
