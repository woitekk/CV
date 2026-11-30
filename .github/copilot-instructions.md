# Copilot instructions

`CLAUDE.md` in the repository root is the single source of truth for this project:
commands, architecture, conventions and git workflow. Read it before making changes.

Key points (see `CLAUDE.md` for details):

- Static personal CV site built with Vite, no framework. Entry: `index.html` → `src/main.js` → `styles/main.css`.
- Mobile-first CSS with custom properties and one breakpoint at `640px`.
- Keep CV content in a single source (`content/cv.json` or `content/cv.md`), not in HTML.
- Tests: Playwright E2E only (`tests/e2e/`), no unit test framework.
- Lint/format: `npm run lint` (ESLint), `npm run fmt` (Prettier).
- Never commit to `master`; use `feat/`, `fix/`, `docs/`, `chore/` or `style/` branches and PRs.
