# Repository guidance

## Build and verify

- `npm run dev` — start the local site.
- `npm run build` — generate the static site in `out/`.
- `npm test` — run the tests.
- `node --test tests/site-config.test.mjs` — run the focused Pages-path test file.
- `npm run lint` — run ESLint.
- `npm run typecheck` — run TypeScript checking.

## Architecture and conventions

- `source/nardy-dovidnyk.html` is the canonical Ukrainian guide and contains its game rules, SVG diagrams, and interactive behavior. Keep it as the source of truth.
- The Next.js root page hosts that guide in a full-viewport iframe. `scripts/copy-guide.mjs` stages the source under `public/` before dev/build; don't edit the generated copy.
- `next.config.mjs` enables static export and derives the GitHub Pages project path from `GITHUB_REPOSITORY` in Actions. Avoid hardcoding asset or guide URLs without accounting for this base path.
- The Pages workflow builds and deploys on pushes to `main`; preserve its static-export artifact path (`out/`).
- Keep the guide usable on phones and larger screens; its existing layout includes safe-area spacing and responsive SVG diagrams.
- Before changing Next.js APIs or configuration, follow `AGENTS.md` and consult the matching version-specific guide under `node_modules/next/dist/docs/`.
