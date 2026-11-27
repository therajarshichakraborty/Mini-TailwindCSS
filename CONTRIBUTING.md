# Contributing

Thanks for taking the time to improve Mini Tailwind.

## Setup

```bash
git clone https://github.com/therajarshichakraborty/Mini-TailwindCSS.git
cd Mini-TailwindCSS
npm install
npm test
```

Node.js 20 or newer is required.

## Workflow

1. Create a branch from `main`.
2. Make your change and add tests in `test/`. Every new utility or variant needs at least one test that asserts the exact CSS output.
3. Run `npm test` and `npm run build`.
4. Open a pull request that explains the change and links any related issue.

## Adding a utility

Utilities live in `src/utilities/`, one module per group. Register them with the registry API:

```js
api.static("content-auto", { "content-visibility": "auto" });

api.functional(
  "tab",
  ({ value }) => (value && /^\d+$/.test(value.value) ? { "tab-size": value.value } : null),
  { suggest: ["2", "4", "8"] },
);
```

Registration order is cascade order, so add utilities next to the group they belong to in `src/utilities/index.js`.

## Code style

- ES modules, two-space indentation, double quotes.
- No comments in source files. Prefer clear names and small functions.
- Keep the package free of runtime dependencies.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `build:`, `ci:` and `chore:`.
