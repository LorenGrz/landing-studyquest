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
- Design: the taste-skill kit (`design-taste-frontend`, taste-skill 2.5), plain CSS and JS copied unchanged into
  `public/assets/`. No Tailwind (ADR 0002).
- Deploy: GitHub Pages from `master` (`.github/workflows/deploy.yml`); `basePath` `/landing-studyquest` only under
  GitHub Actions (`next.config.js`, mirrored in `lib/base.ts` for the kit's asset URLs).

## Commands

- `npm run dev` (http://localhost:3000), `npm run build` (static export in `out/`).

## Layout of the code

- `app/layout.tsx`: metadata, the kit's stylesheets in the starter's order, the brand palette block, the fonts, the
  inline motion flags and `app/page.css` inlined last.
- `app/page.tsx`: the whole page (nav, seven sections, footer). `app/page.css`: only what sits inside a visual.
- `components/KitScripts.tsx`: loads the kit's module scripts (`system.js`, motion, layout, diagrams) after hydration,
  so React never re-renders over their DOM changes. `components/Icon.tsx`: Material Symbols glyphs for the app mocks.
- `public/assets/`: the kit (never edit these files; copy the skill's newer version instead) and the stack's logos
  in `icons/`. `public/dashboard.png`, `public/party-discovery.png`: the app's real screenshots.

## Design

Dealt with the taste skill for a software page (`data-type="software"`):

- Hero `collage` (the app's dashboard and a "quest from your PDF" note on a `gradient-mesh` ground, seed 41), nav
  `nav-mega`, footer `footer-columns`, close `close-type`, rhythm `space`, buttons `tonal`, radius `round`, lit ground
  `sage`, type Geist + Geist Mono (display 500). Card ground `fluted-glass` (re-dealt from `painterly-landscape`:
  cards allow one painted panel a group). Moment `liquid-type` on the brand line "Estudia. Compite. Gana.".
- Palette from the brand (`start.mjs brand`): the app's dark ground and ink with its green `#10b981` as accent and
  action. The app's violet primary is left out and its neutrals turned from hue 284 to 255 (taste never uses violet).
  The ⚡ of the app is the logo and the favicon (in place of a dealt mark).
- Sections, one a screen: hero, `#salas` (Party Discovery window and chat), `#pantallas` (the two screenshots),
  `#lema` (the moment), `#funciones` (four feature cards, two screens), `#stack` (hub diagram and the stack list),
  `#faq`, then the closing footer. Outbound links: the app (`https://lorengrz.github.io/StudyQuest/`), the repo,
  the portfolio and a mailto.
- Copy in rioplatense Spanish under taste's copy rules; facts, numbers and stack are the original page's. The mock
  data inside the app mocks (handles, subjects, ELO numbers) is illustrative.

## Rerun the taste checks and the gate

Taste's work files stay out of git (`.taste-skill/`, `shots/`). With the skill at `$K`
(`~/.claude/skills/design-taste-frontend`) and Node 22 as `node`, from the repo root:

```bash
npm run build
node $K/scripts/copy-lint.mjs out/index.html --kind software
node $K/scripts/consistency.mjs out/index.html --root out --page software \
  --category "app de estudio en grupo" --primary "Probar la app" --profile .taste-skill/chrome-check
node $K/assets/layout/check.mjs --url out/index.html --root out --profile .taste-skill/chrome-layout \
  --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots .taste-skill/shots/layout
node $K/scripts/gate.mjs --start out/index.html --root out --kind software \
  --category "app de estudio en grupo" --primary "Probar la app"   # arms the gate (once)
node $K/scripts/gate.mjs out/index.html                            # one round; rebuild before each
```

The gate must end in `GATE: PASS` before a design change merges. A FAIL judged false goes to
`.taste-skill/waivers.json` with its reason (listed in `.agents/CONTEXT.md`), never worked around in the page.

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
