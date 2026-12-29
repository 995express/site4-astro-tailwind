# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People seeking healing, awakening, or abundance who have tried other modalities (Reiki, sound healing, hypnotherapy) and found them too slow or surface-level. Four ICP personas:

1. High-Performing Abundance Seeker — entrepreneurs/leaders frustrated by lack of tangible results; want laser focus and financial flow.
2. Chronic/Desperate Healer — long-term pain or "incurable" conditions; failed by Western medicine; at point of desperation.
3. Advanced Ascensionist — deeply spiritual, feel "alien" on Earth; want DNA activation, remembrance, galactic initiations.
4. Skeptical Transitioner — drawn to the work but terrified of cult-like dynamics; fiercely protective of sovereignty.

## Product Purpose

Star Magic Healing is a "technology for life" that uses galactic frequencies and quantum-level programming to produce rapid physical and financial shifts. It gives people tools to heal themselves rather than requiring dependence on a guru. Success means a visitor recognizes their own struggle, finds proof relevant to their situation, and takes the free guided reset without feeling sold to.

## Positioning

"A technology for life" — uses "back-end code," "software," and "mathematics" framing to reduce "woo-woo" friction. Unlike mainstream spiritual platforms (Mindvalley, Gaia) or scientific meditation (Joe Dispenza), Star Magic positions itself as rapid, physical, and financial shift technology. Founded by Dr. Jerry Sargeant; global movement of 11,000+ facilitators in 85+ countries.

## Operating Context

Web homepage serving as the first touchpoint for seekers arriving via search, social, or word of mouth. Visitors are often seeking-heavy, emotionally vulnerable, or skeptical. The page must load quickly, feel calm and sovereign, and avoid high-control-group red flags. Deployed on Cloudflare Pages as a static Astro build.

## Capabilities and Constraints

- Interactive Krystal Flower of Life hero with 2,178 deterministic light points and 5-path selector (Infinity, Healing, Training, Events, Business) that swaps imagery/copy in-page.
- Four equal persona entry points, each with objection, answer, proof anchor, and verbatim VoC quote.
- Sovereignty statement explicitly answering "is this a cult?" / "am I being sold to?"
- Segmented proof wall with verbatim testimonials filtered by outcome (clinical, abundance, practice, sovereignty).
- Free guided reset CTA — inactive form by design (practice build), no payment required.
- All navigation links and forms inactive (`href="#"`, `aria-disabled="true"`); only hero path selector, proof filters, and mobile `<details>` menu are interactive (in-page only).
- Self-hosted Playfair Display + Inter fonts (~128 KB, zero third-party requests).
- 41 locally optimized assets (AVIF/WebP/JPEG responsive sets), right-sized, with exact dimensions in manifest.
- `prefers-reduced-motion` respected: hero parallax disabled, static final state rendered.
- Contrast ≥4.5:1 body / ≥3:1 large text on all surfaces.

## Brand Commitments

Voice traits: direct/unpolished confidence, sovereign not messianic, technical not vague, warm/tribal. Positioning statement: "Star Magic Healing is a technology for life for people who have outgrown surface-level healing and want to change the frequency beneath their reality — because the work gives you the tools, not a guru to depend on." Strategic rule: lead with remembrance and unlocking, never teaching.

## Evidence on Hand

- `starmagichealing_icp.md` — detailed buyer persona analysis with VoC language per persona
- Live site teardown (`https://www.starmagichealing.org`) — asset inventory, palette (#f7f5f2 cream, #e8bc76 gold, #052b4a navy, #031838 void), hero plugin mechanics, 176 nav links, duplicated testimonials, 7 broken forms
- `docs/ICP_GAP_AUDIT.md` — verified baseline with prioritized low-hanging fruit
- `docs/COMPONENTS.md` — component specs and contrast table

## Product Principles

1. Technology metaphor first — frame as code/frequency/mathematics to serve abundance seekers and skeptics.
2. Remembrance, not teaching — language about unlocking what's already there.
3. Address the skeptic head-on — explicit anti-guru, pro-sovereignty copy.
4. Persona-specific proof — each ICP type finds their own anchor without mining a carousel.
5. Calm sovereign experience — exaggerated-minimal editorial, dark→light→dark section rhythm, gold hairlines only.

## Accessibility & Inclusion

WCAG AA contrast (4.5:1 body, 3:1 large text), visible `:focus-visible` rings, keyboard-navigable all interactive elements, `aria-pressed` on toggle controls, `aria-disabled` on inactive links/forms, `aria-live="polite"` on dynamic count, `prefers-reduced-motion` support, 44px+ touch targets, skip-to-content link, 375px→1440px responsive.
