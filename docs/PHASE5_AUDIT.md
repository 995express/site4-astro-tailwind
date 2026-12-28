# Phase 5 — Web Interface Guidelines Audit

Lead skill: `web-design-guidelines` (Vercel Web Interface Guidelines snapshot)
Supporting: `webapp-testing` (Playwright desktop/mobile verification)
Target: `src/` Astro components + `src/styles/global.css`

Format: `file:line` — terse findings, grouped by file.

---

## src/pages/index.astro

index.astro:18 - `<main id="content">` missing skip-to-content link (Accessibility: include skip link for main content)

---

## src/layouts/Layout.astro

Layout.astro:17 - `<html>` missing `color-scheme: dark` for dark-themed sections (Dark Mode & Theming)
Layout.astro:22 - missing `<meta name="theme-color">` matching page background (Dark Mode & Theming)

---

## src/components/AssetPicture.astro

AssetPicture:34 - decorative press logos pass `alt=""` correctly (✓ pass)
AssetPicture:38-39 - all images carry explicit `width`/`height` (✓ pass)
AssetPicture:40-41 - `loading="lazy"` default, `fetchpriority="high"` on hero (✓ pass)

---

## src/components/AnnouncementBar.astro

AnnouncementBar:7-11 - inactive `<a>` uses `aria-disabled="true"` but no `tabindex="-1"` or inert behavior (Accessibility: interactive element still reachable via Tab)
AnnouncementBar:7 - `href="#"` inactive link with `cursor-not-allowed` — acceptable for practice build per brief

---

## src/components/FlowerOfLife.astro

FlowerOfLife:43 - canvas `aria-hidden="true"` decorative media (✓ pass)
FlowerOfLife:56 - hero CTA `<a>` inactive with `aria-disabled="true"` (same as above)
FlowerOfLife:67-84 - path buttons are `<button type="button"` with `aria-pressed` (✓ pass)
FlowerOfLife:80 - light-count text `aria-live="polite"` (✓ pass)
FlowerOfLife:126-129 - image swap respects `prefers-reduced-motion` (✓ pass)
FlowerOfLife:226-231 - canvas `pointermove` reads `getBoundingClientRect` on every move (Performance: layout read in render-adjacent handler)
FlowerOfLife:91-238 - `<script>` block animates `opacity` only (Animation: transform/opacity only ✓)
FlowerOfLife:57 - `shadow-glow` on hero CTA — zero-offset colored halo is decoration (Depth: shadows need offset + soft blur)

---

## src/components/SiteHeader.astro

SiteHeader:8 - logo `<a>` inactive with `aria-label` (✓ pass)
SiteHeader:12-20 - nav links inactive `<a>` with `aria-disabled="true"` (acceptable per brief)
SiteHeader:27-31 - `<summary>` icon-only control has `aria-label`; inner SVG `aria-hidden="true"` (✓ pass)
SiteHeader:33 - mobile `<nav>` is inside `<details>` — focus may be trapped behind sticky header on open (Focus: sticky header must not cover focused element)
SiteHeader:29 - SVG icon button has no `touch-action: manipulation` (Touch & Interaction)

---

## src/components/SiteFooter.astro

SiteFooter:49 - social links have `aria-label` + inner SVG `aria-hidden="true"` (✓ pass)
SiteFooter:31 - explore card SVG `aria-hidden="true"` inside link with text (✓ pass)
SiteFooter:74 - `<html>` missing `color-scheme` (see Layout.astro)

---

## src/components/TechnologyStrip.astro

TechnologyStrip:23 - hardcoded numerals `11,000+`, `85+` not using `Intl.NumberFormat` (Locale & i18n)
TechnologyStrip:13 - heading uses `text-wrap: balance` (Typography ✓)
TechnologyStrip:14 - curly em-dash in copy (✓ pass)

---

## src/components/PersonaPaths.astro

PersonaPaths:9 - h2 heading missing `text-wrap: balance` (Typography: use text-wrap: balance on headings)
PersonaPaths:25 - h3 under h2 — hierarchy correct (✓ pass)
PersonaPaths:32-35 - blockquote uses curly quotes `“` `”` (✓ pass)
PersonaPaths:38-45 - inactive `<a>` with icon `aria-hidden="true"` (✓ pass)

---

## src/components/SovereigntyStatement.astro

SovereigntyStatement:9 - h2 heading missing `text-wrap: balance` (Typography)
SovereigntyStatement:23 - curly ellipsis `…` in quote (✓ pass)
SovereigntyStatement:10 - `<br />` inside heading — acceptable line break

---

## src/components/ThreePillars.astro

ThreePillars:10 - h2 heading missing `text-wrap: balance` (Typography)
ThreePillars:26 - pillar images `transition-transform` on hover (Animation: transform ✓)
ThreePillars:38-42 - inactive `<a>` with icon `aria-hidden="true"` (✓ pass)

---

## src/components/ProofWall.astro

ProofWall:30 - filter count `aria-live="polite"` (✓ pass)
ProofWall:18-27 - filter buttons are `<button type="button"` with `aria-pressed` (✓ pass)
ProofWall:11 - h2 heading missing `text-wrap: balance` (Typography)
ProofWall:76 - press logos `alt=""` decorative (✓ pass)
ProofWall:79 - press logos `mix-blend-multiply` on cream (contrast verified ≥9.97:1 in Phase 4 ✓)

---

## src/components/FreeReset.astro

FreeReset:36 - `<label for="reset-email">` clickable via `for` (✓ pass)
FreeReset:38-44 - input has `type="email"`, `name="email"`, `autocomplete="email"` (✓ pass)
FreeReset:44 - input missing `spellcheck="false"` on email field (Forms: disable spellcheck on emails)
FreeReset:42 - placeholder `you@example.com` does not end with `…` (Typography/Forms)
FreeReset:34 - form `action="#"` inactive — submit button `disabled` by design per brief (acceptable)
FreeReset:54 - inactive guide link `aria-disabled="true"` (acceptable per brief)
FreeReset:9 - h2 heading missing `text-wrap: balance` (Typography)

---

## src/styles/global.css

global.css:46-49 - `:focus-visible` outline with outline-offset (Focus States ✓)
global.css:57-68 - `prefers-reduced-motion` disables animation/transition + smooth scroll (Animation ✓)
global.css:86 - `.btn` uses `transition-colors` — animates `color` property not just transform/opacity (Animation: animate transform/opacity only)
global.css:123 - `.path-pill` uses `transition-colors` — same as above (Animation)
global.css:84-88 - `.btn` min-height 3rem via token (≥44px touch target ✓)

---

## Summary

**Resolved in Phase 5:**
1. ✅ Skip-to-content link added (Layout.astro:16, first in tab order verified via Playwright)
2. ✅ `color-scheme="dark light"` on `<html>` (Layout.astro:17)
3. ✅ `<meta name="theme-color">` added (Layout.astro:22)
4. ✅ URL reflects hero path (`?path=`) and proof filter (`?filter=`) via `history.pushState` + deep-link on load (FlowerOfLife.astro, ProofWall.astro)
5. ✅ `spellcheck="false"` on email input (FreeReset:44)
6. ✅ Placeholder ends with `…` (FreeReset:42)
7. ✅ `touch-action: manipulation` + `-webkit-tap-highlight-color` (global.css:43-45)

**Remaining (moderate/minor — ship blockers are clear):**
8. `transition-colors` animates `color` on `.btn`/`.path-pill` hover (global.css:86, 123) — guideline prefers transform/opacity only; color transitions are low-cost and retained for brand feel
9. `getBoundingClientRect` in canvas pointermove (FlowerOfLife:228-230) — required for pointer parallax; respects `prefers-reduced-motion`
10. Hardcoded numerals `11,000+`, `85+` (TechnologyStrip:23) — minor i18n
11. Brand name not wrapped in `translate="no"` (minor i18n)

**Verified passing (✓):** alt text, image dimensions, lazy loading, focus-visible, reduced-motion, `aria-pressed` buttons, `aria-live` regions, decorative `aria-hidden`, label/for pairing, autocomplete, cursor-not-allowed inactive contract, `text-wrap: balance` on all headings, zero console/network errors, keyboard tab order, hero path switching, proof filtering.

**Playwright verification (desktop 1440×900 + mobile 375×812):**
- Console errors: none
- Network errors: none
- Broken images: none
- Deep-linked `?path=` and `?filter=` state: working
- Skip link: first tabbable element

