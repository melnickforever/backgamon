# Backgamon

A Ukrainian-language, static backgammon guide published on GitHub Pages.

**Live site:** https://melnickforever.github.io/backgamon/

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

The site is plain HTML and does not require installing dependencies. The local command uses Python's built-in HTTP server.

To stop the server, press `Ctrl+C`.

## Checks

```bash
npm test
```

The test suite verifies that `index.html` contains the guide and does not use an iframe.

## Project structure

- `index.html` is the complete guide, including its Ukrainian rules, interactive sections, styles, and SVG diagrams.
- `.github/workflows/deploy-pages.yml` deploys the repository directly on pushes to `main`.
