# 0002. The taste-skill kit replaces Tailwind for the page's design

## Status

Accepted

## Date

2026-12-15

## Context

The landing was redesigned with the `design-taste-frontend` skill (taste-skill 2.5): a dealt hero, palette and moments,
copy rewritten under its rules, and a finish gate that must end in `GATE: PASS` before the branch merges. The skill
ships its own design system as plain files (`system.css`, `system.js`, the motion layer, UI fragments, diagrams, effect
grounds, moments) and its gate fails any kit file the page loads that differs from the skill's copy. The page had been
styled with Tailwind 3 utilities and a violet palette copied from the app.

## Decision

- The kit is copied unchanged into `public/assets/` and loaded as plain files: stylesheets in `<head>` in the starter's
  order (`app/layout.tsx`), page CSS (only what sits inside a visual) inlined after them from `app/page.css`.
- The kit's scripts load from a client component (`components/KitScripts.tsx`) after React hydrates the page. They
  rewrite parts of the DOM (the phone menu, the fragments' loops, the moment's filter); run before hydration, a
  mismatch would make React re-render the tree and drop their work.
- Tailwind, PostCSS and Autoprefixer are removed: nothing uses them any more, and Tailwind's preflight would compete
  with `system.css` in the cascade.
- The brand's colours go through `start.mjs brand`: the app's dark ground and ink with its green accent. The app's
  violet primary is left out and the neutrals' violet hue turned to blue, because taste never uses violet as a design
  colour.

## Alternatives considered

- **Keep Tailwind and port the kit's classes to utilities** — rejected: the gate compares the loaded kit files with the
  skill's copy, and a port would also lose the kit's motion and fragment scripts.
- **Load the kit's scripts as `<script type="module">` tags in the HTML** — rejected: they can run before hydration
  and their DOM changes would be undone by React's re-render on a mismatch.
- **Keep the violet primary as the accent** — rejected: taste's colour rule and the redesign brief both forbid violet.

## Consequences

Updating the design means rerunning the skill's scripts and the gate (AGENTS.md, "Design"), not editing utilities.
Kit files are never edited by hand: copy the skill's current version when it changes. The page needs JavaScript for its
motion, loops and diagram; without it every word and picture still shows.
