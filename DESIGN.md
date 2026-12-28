# Star Magic Healing — Homepage Redesign Brief

> Phase 0 deliverable. Source of truth for visual, verbal, and structural decisions.
> Built from `starmagichealing_icp.md` + a teardown of `https://www.starmagichealing.org`.
> Evidence appendix: `docs/ICP_GAP_AUDIT.md` · Skill log: `docs/BUILD_LOG.md`.

---

## 0. Design Goal

> **Turn a proof-heavy but undifferentiated homepage into a calm, sovereign first experience where each of the four seekers recognises their own struggle early, finds their own proof anchor within one scroll, and takes the free no-payment reset — without ever feeling sold to.**

**Success criteria (testable in Phase 5):**
1. Every ICP persona has a named entry point and an explicit answer to their objection within the first two scrolls.
2. Zero trust leaks: no broken forms, typos, duplicated sections, or placeholder authors.
3. One primary CTA label throughout and ≤5 top-level nav destinations (vs 176 links on the live site).
4. Passes keyboard, contrast, reduced-motion, and 375px → 1440px responsive checks; LCP hero image self-hosted and optimized.

This goal is the fixed target that Phase 4 (`impeccable` critique) and Phase 5 (`web-design-guidelines` + `webapp-testing`) audit against.

---

## 1. Brand Truth (from `brand` skill)

**Positioning statement**
> Star Magic Healing is a **technology for life** for people who have outgrown surface-level healing and want to change the frequency beneath their reality — because the work gives *you* the tools, not a guru to depend on.

**Mission** — We help people release emotional heaviness, calm their nervous system and reconnect with the clear, powerful, sovereign self beneath the noise so abundance, vitality and alignment follow.

**Voice traits (3–5)**

| Trait | Do | Don't |
| --- | --- | --- |
| Direct, unpolished confidence | "A technology for life." | Soft wellness euphemisms ("gentle journey") |
| Sovereign, not messianic | "Tools to heal yourself." | Guru worship or dependency language |
| Technical, not vague | "Frequency", "code", "rescan", "mathematics" | Pure "woo-woo" mysticism without structure |
| Warm, tribal | "Your soul tribe", "rising together" | Cold clinical detachment |

**Tone shifts by context**
- Hero / positioning → bold, declarative, minimal.
- Proof / testimonials → verbatim VoC, specific anchors (scans, revenue, years of pain).
- Skeptic-facing copy → transparent, sovereignty-first, no pressure.

**Strategic rule from the ICP:** lead with *remembrance and unlocking*, never *teaching*. Frame the method as technology so the abundance seeker and skeptic both have a rational handle.

---

## 2. Persona → Objection → Proof → Section Map

This is the core ICP-driven design decision: **four equal entry points**, each with its own proof anchor rather than one generic testimonial wall.

| Persona | Core desire | Objection to answer | Proof anchor (from live site / ICP) | Homepage section |
| --- | --- | --- | --- | --- |
| **1. High-Performing Abundance Seeker** ("Entrepreneur/Leader") | Laser focus, financial flow, scaling | "Is this just more woo-woo motivation? Do I have time?" | "$40,000 in debt → $1.2M revenue"; "business absolutely turned around"; "a few minutes a day" | `Paths → Abundance`, `Proof → Business`, `Pillars → Infinity` |
| **2. Chronic / Desperate Healer** ("Last Resort Seeker") | Immediate physical relief where medicine failed | "Is it a scam? Am I too sick to participate?" | Clinical anchors: echocardiogram, "not walked for ten years", "20 years of pain healed in minutes" | `Paths → Physical Healing`, `Proof → Clinical` |
| **3. Advanced Ascensionist** ("Galactic Soul") | DNA activation, remembrance, soul tribe | "Is this authentic? Is there enough depth?" | "Stargate keys and codes", "Krysted Light", "galactic initiations", 2,178 lights Flower of Life | `Interactive Hero`, `Paths → Ascension`, `Pillars → Training` |
| **4. Skeptical Transitioner** ("Sovereignty Seeker") | Tools for themselves, no high-control group | "Is this a cult? Is it a sales pitch?" | "Be sovereign"; "giving YOU the tools so you don't need Jerry"; free reset with no payment | `Sovereignty Banner`, `Free Reset CTA`, `Paths → Sovereignty` |

---

## 3. Visual Direction (from `ui-ux-pro-max` + existing brand assets)

**Style synthesis:** *Exaggerated-minimal editorial* × *luxury navy + gold* × *celestial geometry*.
The `ui-ux-pro-max` design-system search returned a generic pink/minimal palette; we **rejected that** and used its `color` + `style` domain searches instead, grounded in the site's own hero CSS (`--cream:#f7f5f2; --gold:#e8bc76; --navy:#052b4a; --sky:#031838`).

**Palette (primitive tokens → semantic roles)**

| Role | Hex | Use |
| --- | --- | --- |
| `--color-void` | `#031838` | Hero sky, cosmic sections |
| `--color-navy` | `#052b4a` | Dark surfaces, headings on cream |
| `--color-cream` | `#f7f5f2` | Primary light canvas |
| `--color-paper` | `#fffdf9` | Elevated cards |
| `--color-gold` | `#e8bc76` | Accent, light geometry, rules |
| `--color-gold-deep` | `#bf8c34` | Metallic gradient edge, hover |
| `--color-ink` | `#0b1e2d` | Body text on cream |
| `--color-muted` | `#4a5d6b` | Secondary text (≥4.5:1 on cream) |
| `--color-starlight` | `#f6f1e7` | Primary text on dark (≥7:1 on void) |

**Typography (locked in Phase 1)**
- **Playfair Display** (400–700 + italic) for display / headings / pull-quotes — the `ui-ux-pro-max` typography dataset's "Classic Elegant" pairing (Playfair Display + Inter) for luxury/editorial brands; italic supports their existing "*Beneath The Noise*" emphasis.
- **Inter** (300–700) for body / UI — matches their existing body font and provides the clean "technology" counterweight. Consolidates 5 competing live-site families down to 2 (ICP gap audit P3).
- Micro / labels: Inter uppercase, wide tracking, small size — for "Technology for Life" / section indices.
- Self-hosted at build time via Astro Fonts API (`fontProviders.google()`): 3 WOFF2 files, ~128 KB total, zero third-party requests, metric-matched fallbacks.
- **Three-layer token system (Phase 2):** `tokens/tokens.json` (source of truth) → `src/styles/tokens.css` (generated primitives → semantic → component, with `.dark` semantic overrides) → `src/styles/global.css` (`@theme inline` bridges + component classes). Component contracts in `docs/COMPONENTS.md`.

**Composition principles**
- Dark → light → dark section rhythm; the hero is an immersive night sky, the body opens into calm cream "clarity", proof returns to deep navy.
- Massive whitespace around oversized display type (exaggerated minimalism), asymmetric editorial grids for testimonials.
- Gold hairlines and radial light only — no neon, no generic purple gradients.
- The Flower of Life geometry is a *quiet* structural motif: 2,178 deterministic light points, subtle parallax on pointer, static final state under `prefers-reduced-motion`.

---

## 4. Information Architecture (page order)

1. **Utility / announcement strip** — free guided reset (inactive link)
2. **Header** — official logo, 5 consolidated nav groups, inactive Sign In / Sign Up
3. **Interactive Hero** — Krystal Flower of Life light field + 5-path selector (Infinity · Healing · Training · Events · Business) swapping photo, kicker, headline and accent; primary CTA "Get the free Star Magic Reset" (inactive); 2,178-lights counter
4. **Technology for Life** — concise positioning + 3 credibility counters (11,000+ facilitators · 85+ countries · a few minutes a day)
5. **Where Are You Starting?** — 4 equal persona entry cards (Abundance / Physical Healing / Ascension / Sovereignty), each with its objection answered and VoC pull-quote
6. **Sovereignty Statement** — "Tools for you, not a guru to depend on" (directly answers Persona 4)
7. **Three Pillars** — Infinity Membership · Live Events & Healing · Facilitator Training (reusing the 3 Elementor pillar images)
8. **What People Experience** — editorial proof grid with persona-tagged, verbatim stories (clinical + business + meditations), portrait avatars
9. **Featured On** — press logo marquee (paused on hover/focus/reduced motion)
10. **Free Guided Star Magic Experience** — high-contrast dark CTA band with inactive email form + 8 outcomes + Welcome Guide PDF link (inactive)
11. **More Ways To Explore + Footer** — Jerry, Ophiuchus, Free Resources, Private Healing, Community; sitemap columns; app badges; socials

**Interaction contract:** every `<a>` is `href="#"` (or `aria-disabled="true"`), every form has `action=""` / prevented submit, and interactive path selectors are real `<button>` elements with `aria-pressed` and keyboard support — because those *do* work and demonstrate accessible UI without navigating anywhere.

---

## 5. Motion & Accessibility Principles

- Staggered reveal (300–450ms, subtle translate + opacity) on scroll; no parallax or auto-rotating carousel under `prefers-reduced-motion: reduce` (per `ui-ux-pro-max` landing + motion guidance).
- Visible `:focus-visible` ring in gold/cyan on every control; 44px minimum hit targets.
- Contrast ≥4.5:1 for all body copy on both cream and void surfaces; decorative light particles `aria-hidden="true"`.
- Semi-static, right-sized local assets (`image-optimization`): hero photos as WebP/AVIF with explicit dimensions, `loading="eager"` + `fetchpriority="high"` only on the LCP hero image, everything else lazy.

---

## 6. Verified Baseline — Live-Site ICP Gap Audit

Phase 0b (`brand` consistency checklist) verified the live homepage against the ICP before implementation. Full findings, counts, and prioritized low-hanging fruit in **`docs/ICP_GAP_AUDIT.md`**.

Headline findings that sharpen this brief:
- **Persona 3 (Ascensionist)** and **Persona 4 (Skeptical Transitioner)** have zero core ICP vocabulary on the live homepage (`stargate`/`dna`/`matrix` = 0; `guru`/`tools`/`cult`/`sales pitch`/`refund` = 0) → the 4 equal entry points and the Sovereignty Statement are now non-negotiable.
- **7 broken forms**, an author named `"test"`, repeated typos (`Recnnect`, `1.2 milion`, `innerstand`), duplicated sections ("What is Energy Healing?" ×2, all 18 testimonials ×2) and 3 competing labels for one free offer → fixed by design in the rebuild.
- **176 nav links across 4 `<nav>` blocks** → collapsed to 5 destinations, directly answering Persona 1's decision-fatigue pain point.
- **Preserve**: hero headline, "technology for life", Flower-of-Life interactive hero, credibility counters, verbatim VoC stories.
