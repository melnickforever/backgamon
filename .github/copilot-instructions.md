# Repository guidance

## Build and verify

- `npm run dev` — start the local site.
- `npm test` — run the tests.

## Architecture and conventions

- `index.html` is the canonical Ukrainian guide and contains its game rules, SVG diagrams, styles, and interactive behavior. Keep it as the source of truth.
- This is a dependency-free static site; do not introduce a framework or build step unless the task explicitly requires it.
- The Pages workflow deploys the repository root on pushes to `main`.
- Keep the guide usable on phones and larger screens; its existing layout includes safe-area spacing and responsive SVG diagrams.
