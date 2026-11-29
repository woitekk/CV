# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start Vite dev server at http://localhost:5173
npm run build        # Production build → dist/
npm run preview      # Serve built dist/ on port 5173
npm run lint         # ESLint on JS/TS files
npm run fmt          # Prettier format all files
npm run test:e2e     # Run all Playwright E2E tests (headless, 3 browsers)
npm run test:e2e:headed  # Same with browser UI visible
```

Run a single E2E test:
```bash
npx playwright test tests/e2e/home.spec.js -g "test name"
```

**Note:** E2E tests target `http://localhost:5173/` — the dev server must be running before executing tests.

## Architecture

Static personal CV site: `index.html` is the entry point, loading `src/main.js` (ES module) which imports `/styles/main.css`. Vite serves and bundles with no custom config.

**CSS:** Single stylesheet at `styles/main.css`. Theming via CSS custom properties (`--bg`, `--fg`, `--accent`) defined in `:root`. Mobile-first with one breakpoint at `640px`.

**JS:** Minimal — `src/main.js` currently only imports CSS. Add progressive enhancement here; avoid frameworks.

**Testing:** Playwright E2E only (`tests/e2e/`). No unit test framework. Config in `playwright.config.js` — runs Chromium, Firefox, and WebKit sequentially; 2 retries in CI.

**Content convention:** Keep CV data in a single source (`content/cv.json` or `content/cv.md`) rather than embedding it in HTML, so content can be updated without touching layout.

## Git workflow

Never commit directly to `master`. For every change:
1. Create a branch: `git checkout -b feat/<short-desc>`
2. Commit and push the branch
3. Open a PR with `gh pr create` — the user merges it themselves
