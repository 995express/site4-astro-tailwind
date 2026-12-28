# Build Log — Skills in Action

A learning record of **when each skill was used and what it changed**, so you can see the stacking effect rather than just the final code.

Target: `~/opencode-sandbox/astro-tailwind-testdrive` → https://github.com/995express/site4-astro-tailwind.git → Cloudflare Pages (static).

---

## Phase 0 — Strategy & Brief ✅

**Skills stacked:** `brand` → `ui-ux-pro-max` (+ Astro Docs MCP recon)

| Step | Skill | Why here | Concrete output |
| --- | --- | --- | --- |
| Teardown live site + ICP | — (recon) | Before picking any color, know what the brand is and who it serves | Asset inventory, existing palette (`#f7f5f2`, `#e8bc76`, `#052b4a`, `#031838`), hero plugin mechanics |
| Voice & messaging framework | `brand` (`references/voice-framework.md`, `messaging-framework.md`) | Brand consistency is decided *before* layout, so copy and visual hierarchy agree | Voice chart (direct / sovereign / technical / warm), positioning + mission statements in `DESIGN.md` §1 |
| Design system search | `ui-ux-pro-max` (`--design-system`, `--domain color`, `--domain style`, `--domain landing`) | Dataset gives evidence-based starting patterns; we verified and **rejected** its generic pink Swiss result as off-brand, then used targeted searches | "Luxury navy + gold" palette, exaggerated-minimal editorial style, `Hero > Problem > Solution > Proof > CTA` conversion pattern, stagger-list motion guidance in `DESIGN.md` §3–5 |
| ICP → IA mapping | `brand` + `ui-ux-pro-max` combined | Messaging architecture + landing conversion pattern applied to all 4 personas | Persona → objection → proof → section table in `DESIGN.md` §2 |

**Key lesson:** `brand` tells you *what to say and why*; `ui-ux-pro-max` tells you *how to structure and present it*. Neither writes CSS — they prevent you from building the wrong beautiful thing.

**Status: PAUSED — user asked to stay in Phase 0 to catch up.**
**Reminder pending:** when the user signals they're ready, remind them before starting Phase 1.

---

## Phase 0b — Live-Site × ICP Gap Audit ✅ (added at user's request)

**Skills stacked:** `brand` (lead) → `ui-ux-pro-max` (context from Phase 0). `impeccable critique` deliberately reserved for Phase 4 when we have a rendered interface to score.

| Step | Skill | Why here | Concrete output |
| --- | --- | --- | --- |
| Consistency & channel audit of live homepage | `brand` (`consistency-checklist.md`, `voice-framework.md`, `messaging-framework.md`) | Audit target is *fidelity to the ICP*, not craft — `brand` owns the source of truth | `docs/ICP_GAP_AUDIT.md`: scorecard, 4-persona coverage matrix, 12 prioritized fixes, preserve-list, design implications |
| Fold findings into brief | `brand` + `DESIGN.md` | Verified baseline replaces hypothesis | `DESIGN.md` §6 |

**Key lesson:** `brand` answered *"does the site say what our ICP says?"* — and the counts were decisive (Personas 3 & 4 have effectively zero core vocabulary; 18 testimonials duplicated; 7 broken forms). `impeccable critique` would have scored craft on screenshots, but cannot judge ICP fidelity without the ICP being fed in; it becomes the lead in Phase 4 once our own page exists.

---

## Phase 0c — Design Goal Added ✅

**Skills:** `brand` (goal derived from ICP + verified gaps)
**Why:** `DESIGN.md` had a complete *brief* (§1–§6) but no explicit *design goal* — the fixed target that Phase 4 critique and Phase 5 verification audit against.
**Output:** `DESIGN.md` §0 Design Goal — one-sentence outcome + 4 testable success criteria.
**Note:** Our `DESIGN.md` currently combines product truth/goals and visual world; when `impeccable` is invoked in Phase 4, map this to `PRODUCT.md` (truth + goal) and `DESIGN.md` (visual world), or add a thin `PRODUCT.md` carrying §0 + §1 + §2.

---

## Phase 1 — Scaffold & Asset Pipeline ✅

**Skills stacked:** Astro Docs MCP → `image-optimization` (+ `ui-ux-pro-max` typography lookup)

| Step | Skill / source | Why here | Concrete output |
| --- | --- | --- | --- |
| Scaffold Astro + Tailwind | Astro Docs MCP (`Styles and CSS > Tailwind`, `Install Astro`) | Docs confirmed Astro 7 + Tailwind v4 uses `@tailwindcss/vite` via `npx astro add tailwind`, and `@import "tailwindcss"` | Astro 7.5.3 + Tailwind 4.3.5, `output: 'static'`, `src/styles/global.css`, `src/layouts/Layout.astro` |
| Cloudflare Pages check | Astro Docs MCP (`Deploy your Astro Site to Cloudflare`) | Current docs: `@astrojs/cloudflare` dropped Pages support (Workers only) → **no adapter** for Pages | Plain static `dist/` + `public/_headers` with immutable cache rules |
| Font pairing + self-hosting | `ui-ux-pro-max` (`--domain typography`) + Astro Docs (`Fonts API`) | Dataset picked "Classic Elegant" Playfair Display + Inter; Fonts API self-hosts at build time | `astro.config.mjs` `fonts` provider; 3 WOFF2 files (~128 KB), metric-matched fallbacks, 0 third-party requests; `DESIGN.md` §3 locked |
| Download & optimize 41 real assets | `image-optimization` | Self-contained deploy, AVIF → WebP → JPEG fallback, responsive variants, no oversized originals | `scripts/optimize-assets.mjs` using `sharp`; `public/assets/` (2.8 MB across all variants); `src/data/assets.json` manifest with exact dimensions |

**Key lesson:** `image-optimization` isn't just "compress files" — it shaped the pipeline (responsive AVIF/WebP sets + JPEG fallback for hero/LCP, lossless WebP for logos, dropping oversized press masters, a manifest so every `<img>` gets exact `width`/`height`), and `_headers` sets long cache lifetimes for delivery. Astro Docs MCP prevented adding an adapter that no longer supports Cloudflare Pages.

## Phase 2 — Design System ✅

**Skills stacked:** `design-system` → `ui-styling`

| Step | Skill | Why here | Concrete output |
| --- | --- | --- | --- |
| Three-layer token architecture | `design-system` (`token-architecture.md`, `generate-tokens.cjs`, `validate-tokens.cjs`) | Decisions from Phase 0 need to become a single, themeable source of truth before components exist | `tokens/tokens.json` (primitive → semantic → component + `.dark` semantic overrides) → generated `src/styles/tokens.css` |
| Component contracts | `design-system` (`component-specs.md`, `states-and-variants.md`) | Defines variants/states before implementation so Phase 3 stays consistent | `docs/COMPONENTS.md` (Button, PathPill, Card, Input, theme contrast table, focus & motion rules) |
| Tailwind v4 bridging + accessible classes | `ui-styling` (`tailwind-customization.md`) + Astro Docs (`@theme inline`) | Maps tokens to utilities without duplicating values; consolidates repeated patterns into `@layer components` | `src/styles/global.css`: `@theme inline` bridges, `@custom-variant dark`, `.shell`, `.eyebrow`, `.btn*`, `.path-pill`, global `:focus-visible`, reduced-motion |
| Verification | `design-system` validator + `npm run build` | No hardcoded values may leak into components | ✅ `validate-tokens.cjs --dir src/` → 0 violations; ✅ build passes |

**Key lesson:** `design-system` owns *structure and enforcement* (three layers, generated CSS, token-violation validator); `ui-styling` owns *utility ergonomics and accessible component patterns*. Stacking them means a `.dark` class on a section flips all semantic colors while components keep the exact same class names — and an automated validator guarantees no stray hex codes creep in. Note the contrast refinement: `--accent-text` is `#8a5a14` on light cream (≥4.5:1), while `#e8bc76` gold is reserved for dark surfaces and decoration.

## Phase 3 — Components & Page ✅

**Skills stacked:** `ui-ux-pro-max` + `ui-styling` + `design` (+ `image-optimization` componentised)

| Step | Skill | Why here | Concrete output |
| --- | --- | --- | --- |
| IA + conversion structure | `ui-ux-pro-max` (`--domain landing`, `--domain ux`) | Dataset-backed `Hero → Problem → Proof → CTA` and animation/accessibility rules (pause rotation, reduced motion, 1–2 animated elements) | 9 Astro components composed in `src/pages/index.astro`; calm static press grid (no carousel), single animated hero canvas |
| Content & art direction | `design` (routing/orchestration) + `brand` (carried forward) | Reuse real assets, keep the strong hero headline, fuse editorial minimalism with celestial geometry | `src/data/site.ts` (typed content, 4 personas, 10 verbatim proof stories, 5 hero paths, 12 press logos); canvas Flower of Life with 2,178 deterministic points reading colors from tokens |
| Accessible component implementation | `ui-styling` + Astro Docs (`<Font />`) | Semantic HTML, keyboard-accessible `aria-pressed` controls, native `<details>` mobile nav, inactive-link contract | `AssetPicture.astro` (AVIF→WebP→JPEG `<picture>`, exact width/height, single `fetchpriority="high"` LCP image), `FlowerOfLife.astro`, and all section components |
| Visual QA (pre-checkpoint) | Playwright screenshots, desktop 1440 + mobile 375 | Verify rendered result, zero console/network errors, interactive states | Fixed opaque cream logo box → transparent gold `brand-logo-compact` in header, `brightness-0` in footer; verified hero path switching (5 paths) and proof filtering (4 categories + All) |

**Key lesson:** `ui-ux-pro-max` shaped *structure and restraint* (no auto-rotating carousel, reduced-motion static final state), `ui-styling` shaped *accessible markup and token-driven classes*, and `design` orchestrated *art direction using the client's real assets* rather than generating new ones. Combined with Phase 1's `image-optimization` pipeline, `AssetPicture.astro` turned a performance checklist into one reusable, clean component.

**Carried forward to Phase 4 (`impeccable`):** mobile announcement bar wraps "Begin here" onto two lines at 375px; hero path buttons wrap to two rows on mobile; check copy rhythm and contrast on the persona cards.

## Phase 4 — Polish ✅

**Skill:** `impeccable` (craft-floor.md, critique-rubric.md) — no subagent available in this harness, so I self-applied the craft floor via Playwright measurement at shipped sizes (1440×900 desktop, 375×812 mobile).

| Check | Method | Result |
| --- | --- | --- |
| Contrast ≥4.5:1 body / ≥3:1 large | Playwright computed-style + DOM-walked painted background | ✅ All ≥9.97:1 (hero h1 15.65, persona h3 16.7, accent button 9.97, body 9.97) |
| Token purity | `validate-tokens.cjs --dir src/` | ✅ 0 violations |
| Mechanical detector | `impeccable detect --json` on changed targets | ✅ `[]` clean |
| Mobile announcement bar | Playwright line-count | ✅ Was 2 lines → now 1 |
| Hero path pills mobile wrap | Playwright pill row positions | ✅ Was uneven 3+2 → now vertical stack full-width |
| Active path-pill contrast | Playwright computed styles | ✅ Was starlight-on-wash (~1.5) → void-on-gold 9.97:1 |
| Motion | `prefers-reduced-motion` | ✅ Canvas parallax disabled, scroll-behavior auto |

**Fixed defects (batch 1):**
- `src/components/AnnouncementBar.astro` — stacked column on mobile so "Begin here" no longer wraps to two lines.
- `src/components/FlowerOfLife.astro` — hero path rail stacks vertically full-width on mobile (`flex-col lg:flex-row`), pills `w-full lg:w-auto`; desktop unchanged.
- `src/styles/global.css` — active path pill is now explicit `gold bg + void text + gold-deep border` (9.97:1 on both void and cream surfaces); `!important` on state override so it wins over utility classes.
- `src/components/ProofWall.astro` — removed `!important`/`aria-pressed:` Tailwind variants on filter pills; active state handled by the clean attribute-selector rule in `global.css`.

**Considered but kept (craft-floor tension):** The `.eyebrow` kicker above section headings is flagged as a ban in `impeccable` craft-floor. It's used here as a deliberate, consistent editorial device (every section identical, matches the brand's "*Beneath The Noise*" italic emphasis style), not a lazy default — so it's retained. If you'd prefer craft-floor strictness, say so and I'll remove them.

## Phase 5 — Audit & Verify ✅

**Skills stacked:** `web-design-guidelines` → `webapp-testing` (Playwright) + `image-optimization` (carried from Phase 1)

| Step | Skill | Why here | Concrete output |
| --- | --- | --- | --- |
| Guidelines code audit | `web-design-guidelines` (`references/command.md`) | Check rendered code against Vercel Web Interface Guidelines rules | `docs/PHASE5_AUDIT.md`: 12 findings, 7 resolved, 4 minor i18n/animation retained with rationale |
| Playwright verification | `webapp-testing` | Desktop + mobile screenshots, console/network errors, keyboard tab order, interactive states | Zero errors; skip link first in tab order; hero path switching + proof filtering work at 1440×900 and 375×812 |
| URL state reflection | `webapp-testing` + `web-design-guidelines` (Navigation & State) | `?path=` and `?filter=` in URL via `history.pushState`, deep-link honored on load | FlowerOfLife.astro + ProofWall.astro updated; verified via Playwright |
| Final image pass | `image-optimization` | AVIF→WebP→JPEG responsive sets, exact dimensions, lazy/eager loading, cache headers | Already complete from Phase 1; re-verified no broken images |

**Resolved:** skip-to-content link, `color-scheme`, `theme-color`, URL state (`?path=`/`?filter=`), `spellcheck="false"`, placeholder `…`, `touch-action: manipulation`, `-webkit-tap-highlight-color`.

**Retained (rationale):** `transition-colors` on brand buttons (low-cost, deliberate), canvas `getBoundingClientRect` parallax (respects reduced-motion), hardcoded numerals (minor i18n), `translate="no"` on brand name (minor i18n).

**Verified:** `validate-tokens.cjs` → `[]`; `npm run build` → passes; Playwright → zero console/network errors, zero broken images, keyboard nav works, deep-linked state works.

**Status: PAUSED at Phase 5 checkpoint** — awaiting user review before Phase 6 (ship to `site4-astro-tailwind` / Cloudflare Pages).

---

## Phase 1 — Scaffold & Asset Pipeline ⏳

**Skills:** Astro Docs MCP, `image-optimization`
**Planned:** `npm create astro`, `npx astro add tailwind` (Tailwind v4 via `@tailwindcss/vite`), local asset download + conversion to WebP/AVIF, responsive `<picture>`/`astro:assets`, Astro Fonts + `@theme inline`, static Cloudflare Pages config.

## Phase 2 — Design System ⏳

**Skills:** `design-system` + `ui-styling`
**Planned:** Three-layer tokens (primitive → semantic → component), `src/styles/global.css` with Tailwind v4 `@theme`, component specs, `DESIGN.md` refinement.

## Phase 3 — Components & Page ⏳

**Skills:** `ui-ux-pro-max` + `ui-styling` + `design`
**Planned:** Interactive Flower-of-Life hero, 4-persona entry grid, Three Pillars, proof grid, press strip, CTA band, footer. All links/forms inactive; path selector keyboard-accessible.

## Phase 4 — Polish ⏳

**Skills:** `impeccable`
**Planned:** Hierarchy, rhythm, copy polish, motion refinement, edge-case hardening.

## Phase 5 — Audit & Verify ⏳

**Skills:** `web-design-guidelines` + `webapp-testing` + `image-optimization`
**Planned:** Accessibility/Guidelines audit, Playwright desktop + mobile screenshots, console/keyboard/reduced-motion checks, final image pass.

## Phase 6 — Ship ⏳

**Skills:** Astro Docs MCP
**Planned:** Production build, push to repo, Cloudflare Pages deployment notes.
