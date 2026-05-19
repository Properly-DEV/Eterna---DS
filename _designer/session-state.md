# Session State — Eterna Design System

_Last updated: 2026-05-19_

## Done
- **Stage 1 — Tokens** ✅ `tokens/tokens.css` (Dark-only). 133 colors, 17 spacing, 9 radius, 25 text styles (size/line-height/weight/letter-spacing incl. Button 1–3), 4 icon scales, 4 @font-face (Aeonik Pro woff2). Typography weights + tracking pulled from Figma MCP.
- **Stage 2 — Tailwind** ✅ `tailwind.config.ts` (strict mode, no darkMode), `postcss.config.js`, `lib/utils.ts` (`cn()`).
- **Stage 3 — Icons** ⏭️ Skipped — using Lucide React.
- **Stage 4 — CLAUDE.md** ✅ Written, Eterna-specific.
- **Stage 5 — Verification** ✅ Folder structure complete (`components/` created). `TODO.md` created.

## Decisions
- Theme: **Dark only** (only Dark mode semantic export provided; "1. Color modes" likely has a Light mode in Figma — re-run setup in Update mode if light is added later).
- Icons: Lucide React.
- No shadows in this DS (confirmed by user).
- Figma typos kept 1:1: `bg-quarternary`, `colors-ambiet-*`; `radius-xs-2` ≈ dup of `radius-xxs`.

## Open items (TODO.md)
- No `package.json` — project not scaffolded; dependencies not installed.
- Import `tokens/tokens.css` globally once app exists.
- `STATUS.md` not yet created (use ds-status-changelog-tw).

## Components built
- **Button** (`components/Button.tsx`) — from Figma 2029:1093. Types: primary/secondary/tertiary/green/red × sizes L/M/S/XS. States: hover/pressed/focus/disabled/loading via Tailwind modifiers; persistent `active` (Figma "State=Active") via `active` prop + `aria-pressed` (tertiary/green/red only). Lucide `Loader2` spinner for loading. Native `<button>`, forwardRef, full token mapping. Open: button heights L/M not tokenized (TODO.md).

## Previews
- `_preview/Button.html` — full type×size matrix, live interaction states, color + geometry spec tables. Open in browser to compare with Figma. (`_preview/` gitignored.)

## Next
- Open `_preview/Button.html` and compare with Figma frame 2029:1093.
- Initialize the project + install deps (see TODO.md) so the component can be type-checked/built.
- `STATUS.md` does not exist yet — create with ds-status-changelog-tw, then it will track Button.
- Continue building components with **ds-figma-to-react-tw**.
