---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface Brief: Homepage

Scope: single landing page (src/pages/index.astro)
Visitor mode: Persuade (landing page / marketing)

## Audience, job, action/task, proof/content, constraints
- Audience: four ICP personas — Abundance Seeker, Last Resort Seeker, Galactic Soul, Sovereignty Seeker (from starmagichealing_icp.md)
- Job: recognize their own struggle early, find their own proof anchor within one scroll, take the free no-payment reset
- Action/task: click path selector, read persona entry, read proof story, interact with free reset form (inactive by design)
- Proof/content: 10 verbatim testimonials segmented by clinical/abundance/practice/sovereignty; 5 hero paths with imagery/copy swap; 3 credibility counters (11,000+ facilitators, 85+ countries, a few minutes a day); 12 press logos
- Constraints: all links/forms inactive per practice brief; only hero path selector, proof filters, and mobile nav menu are interactive; static Astro build for Cloudflare Pages; zero third-party font requests

## Chosen direction and memorable moment
Direction: calm sovereign first experience — dark void hero with Krystal Flower of Life light field (2,178 deterministic points), cream body sections, gold accents only, Playfair Display + Inter typography. Memorable moment: the interactive hero path selector swapping photography, headline, and copy in-page while the light field responds to pointer (disabled under reduced motion).

## Unresolved decisions
- `.eyebrow` kicker above section headings retained as deliberate editorial device despite impeccable craft-floor ban — confirmed by user as consistent with brand's "Beneath The Noise" italic emphasis style
- `transition-colors` on brand buttons retained (low-cost deliberate color transition, not transform/opacity-only)

---

## Direction contract

THESIS: The homepage owns one idea — "a technology for life that gives you the tools, not a guru to depend on" — and refuses the category-default arrangement of a generic wellness landing page with a hero-metric template, eyebrow kickers as lazy labels, same-size icon+heading+text cards, and a sales-pitch CTA hierarchy.

OWN-WORLD: Palette — void #031838, navy #052b4a, cream #f7f5f2, paper #fffdf9, ink #0b1e2d, muted #4a5d6b, starlight #f6f1e7, gold #e8bc76, gold-deep #bf8c34, gold-ink #8a5a14, focus #2ca2c9. Component language — Playfair Display display/headings + Inter body/UI; three-layer tokens (primitive→semantic→component); section rhythm dark→light→dark; gold hairlines and radial light only, no neon or generic gradients; 48px minimum touch targets; `:focus-visible` 3px gold ring; `prefers-reduced-motion` static final state.

STORY: The visitor understands that Star Magic Healing is a technology for life (not wellness pep talk), believes the work gives them tools they can use themselves (sovereignty, not guru dependence), and does one thing — takes the free guided Star Magic Reset with no payment required — or selects their path (abundance, healing, ascension, events, business) to see imagery and copy matched to their situation.

FIRST VIEWPORT: Dark void hero (min-height 860px–92svh) occupying the full first viewport. Composition: hero photograph on the left/center with composed contrast wash; 2,178-point Krystal Flower of Life canvas overlay reading colors from design tokens; editorial headline "There Is A More Powerful Version Of You / Beneath The Noise." in Playfair Display display size; body copy in Inter; primary CTA "Get the free Star Magic Reset" (gold on void); secondary "Explore Star Magic" link; below the fold but within first scroll: 5-path selector rail swapping hero photo/copy in-page, then "A Technology For Life" strip with 3 credibility counters. Primary action sits at center-left of first viewport.

FORM: seed: none (pinned) — direction pinned whole by DESIGN.md §0 design goal and §1–§6 verified baseline, skipping concept-seed roll. The pinned words: "Turn a proof-heavy but undifferentiated homepage into a calm, sovereign first experience where each of the four seekers recognises their own struggle early, finds their own proof anchor within one scroll, and takes the free no-payment reset — without ever feeling sold to."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
