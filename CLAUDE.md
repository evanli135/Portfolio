# Portfolio — agent guide

React 19 + Vite 7 + TypeScript, deployed on Vercel (static SPA, no API functions). Plain CSS, no Tailwind.
`BRIEF.md` is the product brief: check changes against it, and update it first when Evan changes his mind.

## Layout
```
src/data.ts              CONTENT: site line, links, Work/Projects/Education/Writing entries. Edit here to change text.
src/field-data.ts        Hero field inputs: machine-code lanes and the allow/deny policy.
src/skills-data.ts       Skills groups (Programming Languages first) and their tools.
src/sky-data.ts          Star catalog for the background sky.
src/layer.tsx            LayerCtx (human | agent), SharedCtx (tab, diagram phase, theme), LIGHT_MODE flag.
src/App.tsx              Renders the page twice (human + agent layers), routes, theme.
src/pages/               Home (Hero + Journey), NotFound.
src/components/
  Hero.tsx               Name window and typing tagline; hero/Chrome.tsx (title bar with live readouts, section keys),
                         hero/Shortcuts.tsx (three floating windows), hero/typing.ts and hero/live.ts (shared timers).
  Field.tsx              Packet pipeline around the hero: bytes → asm → syscall → intent, checked at the fence.
  Journey.tsx            File-tree index + tab panels; the Skills tab renders Skills.tsx.
  Timeline.tsx           Work tab's first panel: each role's months (Entry.span) as bars on one line, the month axis.
  Project.tsx            A project's figure (screenshot or README code) and its feature bullets with symbols.
  Corner.tsx             Fixed icon links (top right) and the brand that appears after the hero.
  Lens.tsx               Cursor lens that reveals the agent layer on the landing screen.
  Text.tsx               Text (agent layer shows tokens) and AgentOnly notes.
  Sky.tsx                Real-time sky background.
  symbols/               Custom SVG symbols: Glyph primitive, iso.ts (isometric helpers), parts, sections,
                         entries, subjects, features (project bullets), skills (group scenes), tools (simple-icons logos + drawn glyphs).
src/diagrams/            Work-entry diagrams: Diagram.tsx renderer, specs.ts coordinates.
src/styles/              base.css (tokens, layers, corner, glyph classes), hero, field, journey, skills, project, timeline. Imported by index.css.
scripts/render-brand.mjs brand/*.svg → public/*.png (`npm run brand`).
```

## Two layers
Everything renders twice: the human layer and an amber, `inert`, `aria-hidden` agent layer clipped to the lens.
- Output must be deterministic and layout-identical in both layers (no random values at render, no layer-specific sizes).
- Label things for the agent view with `data-prov` (`trusted` | `untrusted` | `tool`) and `data-prov-label`.
- Agent-only annotations use `AgentOnly`; use `useId()` from layer.tsx so ids exist only in the human layer.
- Page facts count words from human-layer text, so decorative text goes in `data-*` attributes shown via CSS `content: attr()`.

## Conventions
- Dark terminal theme only: `LIGHT_MODE = false` in layer.tsx, mirrored in the index.html inline script. Keep the light code paths.
- Colors come from CSS tokens in base.css (`--bg --raise --ink --muted --rule --acc --acc-soft --hot`); no new literals.
- One accent site-wide (`--acc`). `data-hue` stays in data.ts / skills-data.ts but is not drawn. Amber (`--hot`) means denied.
- Hologram glow (`--holo` filter, `--acc-glow` text-shadow) and scanlines go on drawings and short accent labels only, never body text. The homepage's terminal motion (typing tagline, blinking cursor, live title-bar readouts, floating shortcut windows) is back; keep it to the hero, and no other decorative labels (BRIEF, 2026-12-04).
- Fonts: `--display` (Big Shoulders), `--mono` (Share Tech Mono), `--term` (VT323), `--sans` (IBM Plex Mono).
- Symbols are custom SVG on `Glyph` with the `g-line / g-face / g-dim / g-acc` classes; isometric via `iso.ts`. Keep them thin, minimal, one accent.
- Official logos come from `simple-icons` (CC0), drawn in the accent with scanlines; draw a glyph when no correct mark exists.
- Keep motion calm and honor `prefers-reduced-motion`.
- Functions <= 60 lines: split into named subcomponents in the same file. Data files must not define components (react-refresh lint).
- Comments: one line, why/what-not-obvious only. `TODO(evan)` marks copy Evan must confirm.
- Verify: `npx tsc -b && npx eslint .`, then check the page with the `dev` preview (port 5173).
