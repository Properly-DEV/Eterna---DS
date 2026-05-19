# Eterna — Design System

> Project conventions file. Read before every session.

## Stack
- React + TypeScript
- Tailwind CSS (strict mode — only design-system tokens are exposed as utilities)
- Tokens: `tokens/tokens.css` (values) → `tailwind.config.ts` (mapping)
- Utilities: `lib/utils.ts` (`cn()` for class merging)
- Theme: **Dark only** — single `:root` block, no `darkMode` strategy

## Figma
- File: https://www.figma.com/design/Pg8f2kSGQrdUNXHcXQnGRx/Eterna---Design-System
- MCP: available
- Last export: 2026-05-19

## CSS Strategy
- Approach: Tailwind utility classes in `className`
- Config: `tailwind.config.ts` — all design tokens mapped from `tokens/tokens.css`
- Variants: use `cva` (class-variance-authority) for component variant definitions
- Class merging: use `cn()` from `lib/utils.ts` for conditional and merged classes
- Tokens: referenced as Tailwind classes — never raw hex/px values in className or style
- Semantic colors: `text-primary`, `bg-brand-primary`, `border-focus` (fg/bg/border prefixes are stripped — never write `bg-bg-*`)
- Primitive scales also available on all utilities: `bg-neutral-500`, `text-primary-500`, `border-red-600`
- Typography: one class sets size + line-height + weight + tracking — `text-heading-1`, `text-body-4`, `text-button-1`, `text-label-3`
- Buttons use `text-button-*` which already applies `+5%` letter-spacing; add `capitalize` for button labels (per Figma)
- Icon sizing: `w-icon-s h-icon-s` + `stroke-icon-s` (scales: xxs/xs/s/m)
- Interaction states: Tailwind state modifiers (`hover:`, `focus-visible:`, `active:`, `disabled:`) — NEVER JS props
- Focus ring: `focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2`
- Disabled: `disabled:opacity-40 disabled:cursor-not-allowed`
- No custom CSS classes — prefer utility composition. The only CSS file is `tokens/tokens.css`

## Decision Rules
- Before changing a file, check what other files or skills depend on it. If a change breaks something downstream — fix both or don't change.
- Never add code, props, or files that aren't needed right now. Three simple lines beat one clever abstraction.
- When a value is missing (token, prop, spec) — report the gap, don't guess. Use a placeholder with a comment and add to TODO.md.
- Before fixing a problem, ask: "what do we lose if we do nothing?" If the answer is "nothing important" — skip it.
- Focus on the 20% of issues that cause 80% of problems. Critical findings first, suggestions last.
- After every change, check: did this break something else? If yes — fix it now, not later.

## Naming Convention
- Variant values: lowercase (`"primary"`, `"secondary"`, `"tertiary"`)
- Size values: lowercase (`"sm"`, `"md"`, `"lg"`)
- Boolean props for states: `disabled` (native), `loading` (custom) — never string enums

## Component File Structure
Each component is a single `.tsx` file. Order inside the file:
1. Header comment (name, Figma node, date)
2. Imports (React, cva, cn, lucide-react)
3. Exported types/interfaces
4. Variant definitions with `cva`
5. Main component with `forwardRef`
6. `export default`

## Icons
- Library: **Lucide React** (`lucide-react`) — no custom SVG assets
- Decorative icons: `aria-hidden="true"`
- Icon colors: `currentColor` (styled via Tailwind `text-*` class on parent or icon itself)
- Icon size/stroke: use the `w-icon-* h-icon-*` and `stroke-icon-*` scale, not arbitrary pixel values

## Token Notes
- Figma source names are kept 1:1 — including authored typos: `bg-quarternary`, `colors-ambiet-*`. Do not "correct" these; they must match the design source.
- `radius-xs-2` (6px) is a Figma-side near-duplicate of `radius-xxs` (4px) — prefer `radius-xxs` unless a spec explicitly calls for `xs-2`.
- No shadow/elevation tokens — this DS has no shadows by design.

## Audit History
QA skill maintains `{ComponentName}.audit.md` files next to each component. Before auditing a component, read its audit file for context on previous findings and regressions. Token gaps from audits are tracked in `TODO.md`.

## Component list
See `STATUS.md` for the full list of components and their status.
