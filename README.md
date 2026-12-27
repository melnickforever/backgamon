# Backgamon

A Ukrainian-language backgammon guide built with Next.js and published as a static site on GitHub Pages.

**Live site:** https://melnickforever.github.io/backgamon/

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

Run the focused Pages-path tests with:

```bash
node --test tests/site-config.test.mjs
```

## Project structure

- `public/guide.html` is the canonical guide, including its Ukrainian rules, interactive sections, and SVG diagrams.
- `src/app/` provides the responsive Next.js shell around the guide.
- `next.config.mjs` configures static export and the GitHub Pages project path.
- `.github/workflows/deploy-pages.yml` tests, builds, and deploys on pushes to `main`.
