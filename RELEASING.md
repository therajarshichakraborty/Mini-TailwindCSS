# Releasing

This checklist publishes `mini-tailwind-cli` to npm and deploys the website to GitHub Pages.

## One-time setup

1. Create an npm account at [npmjs.com](https://www.npmjs.com/signup) and enable two-factor authentication.
2. Confirm the name is free with `npm view mini-tailwind-cli`. A 404 means it is available.
3. Log in locally with `npm login` and check with `npm whoami`.
4. In the GitHub repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
5. For automated publishing, create an npm **Automation** access token and add it as the `NPM_TOKEN` secret under **Settings > Secrets and variables > Actions**.

## Release steps

1. Update `version` in `package.json` and `src/version.js`, and add an entry to `CHANGELOG.md`.
2. Verify everything:

   ```bash
   npm ci
   npm test
   npm run build
   npm pack --dry-run
   ```

3. Commit, tag and push:

   ```bash
   git commit -am "chore: release v2.0.0"
   git tag v2.0.0
   git push origin main --tags
   ```

4. Publish, either manually:

   ```bash
   npm publish --access public
   ```

   or by creating a GitHub release for the tag, which runs `.github/workflows/publish.yml` and publishes with provenance.

5. Check the package page at `https://www.npmjs.com/package/mini-tailwind-cli` and the CDN build at `https://cdn.jsdelivr.net/npm/mini-tailwind-cli@2/dist/mini-tailwind.min.js`.

Every push to `main` redeploys the website to `https://therajarshichakraborty.github.io/Mini-TailwindCSS/`.
