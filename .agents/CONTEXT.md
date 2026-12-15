# landing-studyquest - Repository Context

## Purpose

Sitio estático de portfolio para [StudyQuest](https://github.com/LorenGrz/StudyQuest) — plataforma de estudio colaborativo con matchmaking en tiempo real y quests generadas por IA.

## Stack

- Next.js 16 static export, React 19, TypeScript, npm on Node 22. Styled with the taste-skill kit in
  `public/assets/` (no Tailwind, ADR 0002). Design and how to rerun the gate: AGENTS.md.

## Current state

- 2026-12-15: full taste-skill redesign on `feat/taste-redesign` (software page, brand palette without violet, copy
  rewritten with the same facts). `GATE: PASS` on round 1 of 3 (2026-12-15), with one waiver in the local
  `.taste-skill/waivers.json`:
  - `text-only` on `section#faq`: the FAQ follows taste's faq recipe (text only, answers open) and the close is
    `footer.closing`; the checker takes the last section inside `main` for the close.
- Open WARNs (not blocking): perf flags `dashboard.png` in the nav's menu card (no width/height, not lazy,
  oversized); the tonal secondary button sits 1.13:1 off the ground; mock text under 4.5:1 inside the fragments.

## Commands

See AGENTS.md for detected commands.

## Repo facts

- Owner: LorenGrz
- Base branch: `master`. Single branch flow on `master`. See "Workflow contract" in AGENTS.md for the full picture and what's actually enforced.

Last validated: 2026-12-15
