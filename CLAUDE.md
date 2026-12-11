# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Testing

E2E tests target `http://localhost:5173/` — the dev server (`npm run dev`) must be running before `npm run test:e2e`.
Run a single test: `npx playwright test tests/e2e/home.spec.js -g "test name"`

## Conventions

**JS:** Plain ES modules in `src/main.js`; avoid frameworks.

**Content:** Keep CV data in a single source (`content/cv.json` or `content/cv.md`) rather than embedding it in HTML, so content can be updated without touching layout.

## Git workflow

Never commit directly to `master`. For every change:

1. Sync first: `git checkout master && git pull --ff-only`
2. Create a branch with a type prefix:
   `feat/` (new feature/content), `fix/` (bug), `docs/` (CLAUDE.md, README),
   `chore/` (deps, config, CI), `style/` (CSS-only visual tweaks).
   Use short kebab-case: `fix/footer-copyright`.
3. Commit in small, focused commits. Message: imperative mood, ≤72 chars
   (`Add contact section`, `Fix nav overflow on mobile`). One logical change per branch.
4. Before pushing, run `npm run lint`, `npm run fmt:check`, `npm run build` and
   `npm run test:e2e` (dev server running) — the same checks CI runs.
   Don't push if they fail; report the failure instead.
5. Never stage `screenshot.png`, `test-results/`, `.claude/settings.local.json`
   or other local artifacts. Stage files explicitly, not `git add -A`.
6. `git push -u origin <branch>`, then stop. The user opens and merges the PR
   (squash merge preferred). Do not run `gh pr create` or merge.
7. Undoing an experiment: drop/amend the commits on the branch before pushing
   rather than adding revert commits.

After a PR is merged, clean up when asked:
`git checkout master && git pull --ff-only && git branch -d <branch> && git push origin --delete <branch>`
