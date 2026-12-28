# Component Specifications (Phase 2)

Token-driven specs for the Phase 3 build, following the `design-system` component-spec pattern. All values come from `tokens/tokens.json` → `src/styles/tokens.css` → `src/styles/global.css`; **no component hardcodes a hex color or pixel size** (`validate-tokens.cjs` passes clean).

## Theme switching by section

Sections alternate light/dark via a single `.dark` class on the section wrapper. Semantic tokens flip (`--surface-bg`, `--surface-fg`, `--surface-card`, `--surface-muted`, `--surface-line`, `--accent-text`, `--accent-ring`) and component button tokens flip for `.dark`. Utilities stay identical (`bg-bg`, `text-fg`, `text-muted`, `border-line`) — that's the payoff of the three-layer architecture.

| Context | Background | Body text | Muted text | Accent text | Contrast |
| --- | --- | --- | --- | --- | --- |
| Light (default) | `#f7f5f2` cream | `#0b1e2d` ink | `#4a5d6b` | `#8a5a14` gold-ink | ≥ 6.3:1 |
| Dark (`.dark`) | `#031838` void | `#f6f1e7` starlight | `#b9c9d6` | `#e8bc76` gold | ≥ 9.4:1 |

> Gold `#e8bc76` is used for **decoration and dark-surface text only**. On cream, text uses `--accent-text` (`#8a5a14`) to clear 4.5:1.

## Layout & type utilities

| Class | Token | Purpose |
| --- | --- | --- |
| `.shell` | `--spacing-page` + `--spacing-gutter` | Centered max-width container with adaptive gutters |
| `.eyebrow` | `--primitive-fontSize-label` | Uppercase tracked section kicker |
| `py-band` | `--spacing-section` (`clamp(4rem, 9vw, 8rem)`) | Spacious vertical section rhythm |
| `text-display` / `text-h2` / `text-h3` | fluid primitive font sizes | Display / section / card headings (`font-display` = Playfair) |
| `font-sans` | `--font-inter` | Body, labels, UI |

## Button

Min-height `var(--button-min-height)` (3rem / 48px ≥ 44px target), horizontal padding `var(--button-padding-x)`, radius `var(--button-radius)`.

| Variant | Class | Background | Text | Hover | Use |
| --- | --- | --- | --- | --- | --- |
| Primary | `.btn .btn-primary` | `--button-bg` | `--button-fg` | `--button-hover-bg` | Hero + section primary CTA |
| Accent | `.btn .btn-accent` | `--button-accent-bg` (gold) | `--button-accent-fg` (void) | `--button-accent-hover-bg` | Highest-emphasis free reset CTA on dark |
| Outline | `.btn .btn-outline` | transparent | `--surface-fg` | `--surface-raised` | Secondary / tertiary action |

**Inactive-link rule (brief):** every CTA is rendered as `<a href="#" aria-disabled="true">` with `cursor-not-allowed` or as a real `<button type="button" disabled>` where appropriate — never a dead-looking link with no semantics. Buttons for the hero path selector and mobile nav *do* work (in-page interaction only).

## Path selector pill (interactive hero)

| State | Background | Border | Text |
| --- | --- | --- | --- |
| Default | `--path-bg` | `--path-border` | `--surface-fg` at 85% |
| `aria-pressed="true"` | `--path-active-bg` | `--path-active-border` | `--surface-fg` |
| `:focus-visible` | — | `--accent-ring` outline (`--focus-width`, `--focus-offset`) | — |

Keyboard-accessible `<button type="button" aria-pressed>`; no navigation occurs.

## Card

`background: var(--card-bg)`, `border: 1px solid var(--card-border)`, `padding: var(--card-padding)`, `border-radius: var(--card-radius)`, `box-shadow: var(--shadow-card)` for elevated variants.

## Input (inactive form markup)

`min-height: var(--input-min-height)` (48px), `padding-inline: var(--input-padding-x)`, `border: 1px solid var(--input-border)`, focus ring `var(--input-focus-ring)`. Form has `<label>` + hint, `aria-disabled` on submit, and `onsubmit` prevented via `<form action="#">` with no JS submission.

## Global focus & motion

- Focus outline: `--focus-width` (3px) solid `--accent-ring`, offset `--focus-offset` (3px), applied to `:focus-visible` on all interactive elements.
- Motion: `--primitive-duration-fast` (150ms) for state changes, `--primitive-duration-normal` (220ms) for transitions, `--primitive-duration-slow` (400ms) for scroll reveals. `prefers-reduced-motion: reduce` disables animation/transition durations and smooth scrolling globally.
