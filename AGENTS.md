# AGENTS.md

Single source of truth for humans and AI agents (Codex, Cursor, Claude, others) working on **landing-studyquest**. If this file and the code disagree, the code wins - fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

## Purpose

Sitio estático de portfolio para [StudyQuest](https://github.com/LorenGrz/StudyQuest) — plataforma de estudio colaborativo con matchmaking en tiempo real y quests generadas por IA.

## Stack

- Next.js 16 (App Router, `output: 'export'` to `out/`), React 19, TypeScript. npm, Node 22 (the CI's).
- Design: plain CSS in `app/page.css` (no kit, no Tailwind). taste-skill was a reference only (2026-12-16).
- Deploy: GitHub Pages from `master` (`.github/workflows/deploy.yml`); `basePath` `/landing-studyquest` only under
  GitHub Actions (`next.config.js`, mirrored in `lib/base.ts` for files under `public/`).

## Commands

- `npm run dev` (http://localhost:3000), `npm run build` (static export in `out/`).

## Layout of the code

- `app/layout.tsx`: metadata, fonts (Geist, Geist Mono) and `app/page.css`.
- `app/page.tsx`: the whole page. `lib/base.ts`: the base path for every file under `public/`.
- `public/screens/`: the app's four real screens (dashboard, party, profile, tournaments), from
  `docs/images` in LorenGrz/StudyQuest, as webp. `public/share.jpg`: the portfolio's cover of the app.

## Design (2026-12-16, Loren: "no tiene sentido", rehecha)

- The app's own colours: dark ground `#0d0d18`, violet action `#7c3aed`, indigo highlight `#4954f7`
  (Loren chose them over taste's no-violet rule).
- Only real screens of the app, in phone frames. No HTML mocks of the UI, no invented data or features.
- Sections: hero (two phones), `#como` (3 steps), `#pantallas` (4 screens; a swipe row on phones),
  `#stack`, close, footer. Facts follow the app's README and the portfolio's project entry.
- Less text: no captions or decorative copy (Loren's rule).

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| Branch names observed: fix/ (1) | this section | nothing (convention only) |
| Direct commits to `master` observed (1 of last 3 commits, no PR/merge-commit flow for most of them) | this section | nothing (convention only) |
| ~50% of the last 2 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.
