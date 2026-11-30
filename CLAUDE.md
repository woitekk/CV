# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start Vite dev server at http://localhost:5173
npm run build        # Production build → dist/
npm run preview      # Serve built dist/ on port 5173
npm run lint         # ESLint (flat config: eslint.config.mjs)
npm run fmt          # Prettier format all files
npm run fmt:check    # Prettier check without writing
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

1. Sync first: `git checkout master && git pull --ff-only`
2. Create a branch with a type prefix:
   `feat/` (new feature/content), `fix/` (bug), `docs/` (CLAUDE.md, README),
   `chore/` (deps, config, CI), `style/` (CSS-only visual tweaks).
   Use short kebab-case: `fix/footer-copyright`.
3. Commit in small, focused commits. Message: imperative mood, ≤72 chars
   (`Add contact section`, `Fix nav overflow on mobile`). One logical change per branch.
4. Before pushing, run `npm run lint`, `npm run build` and `npm run test:e2e` (dev server running).
   Don't push if they fail; report the failure instead.
5. Never stage `screenshot.png`, `test-results/`, `.claude/settings.local.json`
   or other local artifacts. Stage files explicitly, not `git add -A`.
6. `git push -u origin <branch>`, then stop. The user opens and merges the PR
   (squash merge preferred). Do not run `gh pr create` or merge.
7. Undoing an experiment: drop/amend the commits on the branch before pushing
   rather than adding revert commits.

After a PR is merged, clean up when asked:
`git checkout master && git pull --ff-only && git branch -d <branch> && git push origin --delete <branch>`
