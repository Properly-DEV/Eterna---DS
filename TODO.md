# TODO

Items to resolve before the first component can be built.

## Dependencies
- [ ] No `package.json` yet — initialize the project and install:
  ```
  npm install tailwindcss postcss autoprefixer class-variance-authority clsx tailwind-merge
  npm install lucide-react
  npm install -D typescript @types/react @types/react-dom
  ```
- [ ] Wire `tokens/tokens.css` into the app entry (import it once globally) so the CSS custom properties are available.

## Notes (not blockers)
- Theme is **Dark only** — `tokens.css` has a single `:root` block, `tailwind.config.ts` has no `darkMode`.
- No shadow/elevation tokens — confirmed none exist in this design system.
- Figma authored typos preserved 1:1 in tokens: `bg-quarternary`, `colors-ambiet-*`. Do not "fix" — they must match Figma.
- `radius-xs-2` (6px) ≈ near-duplicate of `radius-xxs` (4px) in Figma; prefer `radius-xxs` unless a spec calls for `xs-2`.
- Icons: Lucide React (no `assets/icons/` folder by design).

## Token gaps (found while building components)
- [ ] **Button heights** — L=56px, M=44px have no spacing/size token in Figma; coded as `h-[56px]`/`h-[44px]` arbitrary values in `components/Button.tsx`. S/XS map cleanly (`h-4xl`/`h-3xl`). Add `--button-height-*` tokens if these should be tokenized. (Figma authored these as raw values too.)

## To confirm
- [ ] Button "State=Active" interpreted as a persistent selected state → `active` prop + `aria-pressed`. Confirm this is a toggle/selected semantic (vs. just a styling hook).
- [ ] Disabled rendered as `opacity-40` per CLAUDE.md convention. Figma defines distinct disabled color tokens for `secondary` only; confirm opacity is acceptable there.
- [ ] Component list / status tracking → run `ds-status-changelog-tw` to create `STATUS.md` before/while building components.
