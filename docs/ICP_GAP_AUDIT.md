# Phase 0b — Live Site × ICP Gap Audit

**Lead skill:** `brand` (`references/consistency-checklist.md`, `voice-framework.md`, `messaging-framework.md`)
**Supporting evidence:** direct teardown of `https://www.starmagichealing.org` HTML/CSS (1,017,446 bytes, captured 2026-12-25)
**Purpose:** establish a verified baseline before redesigning — what on the live homepage already serves the ICP, what contradicts it, and what low-hanging fruit is worth fixing first.

> All findings are counts/observations from the live homepage, not opinions about the business. Testimonial quotes are verbatim from the existing site.

---

## 1. Brand Consistency Scorecard (`brand` checklist)

| Dimension | Verdict | Evidence |
| --- | --- | --- |
| **Voice — confident, technical, sovereign** | ⚠️ Partial | Strong core line ("a technology for life", "sovereign you"), but diluted by generic wellness filler ("sacred technology", "global movement") and typos that undercut the precision frame. |
| **Messaging — value prop clear & differentiated** | ✅ Strong | "Frequency beneath everything", "11,000+ facilitators", "85+ countries", "a few minutes a day" are concrete and on-brief. |
| **Messaging — all 4 personas addressed** | ❌ Gap | Personas 3 & 4 have essentially **zero** ICP vocabulary on the homepage (see §2). |
| **CTA consistency** | ❌ Gap | Same free audio offer has ≥3 labels: "Get the free Star Magic Reset", "Get the free guided star magic reset", "Get The FREE Guided Star Magic Experience". Plus "Start Free Trial", "Explore Infinity", "Sign Up" competing for attention. |
| **Website / trust hygiene** | ❌ Gap | **7** instances of `Oops! We could not locate your form`; a testimonial author literally named **"test"**; multiple typos. |
| **Visual identity — typography** | ❌ Gap | At least 5 font families in play: `Inter`, `Poppins`, `CenturyGothic`, `Radio Canada Big`, plus hero-specific `SMHPoppins`/`SMHInter`. |
| **Navigation / clarity** | ❌ Gap | 4 `<nav>` blocks, **176** links in nav markup, 6 mega-menu groups; "EXPLORE" and several utility links point to `#`. |
| **Proof structure** | ⚠️ Partial | High proof *volume* (18 unique testimonials, 20+ press logos) but zero segmentation by outcome or persona — and the entire testimonial set is **duplicated**. |

---

## 2. Persona Coverage Matrix (the core ICP test)

| Persona | ICP language / proof | On live homepage | Verdict |
| --- | --- | --- | --- |
| **1 · High-Performing Abundance Seeker** | "Vibrating in the frequency of abundance", "$40,000 in debt → $1.2M", "laser focus", "a few minutes a day" | `abundance` ×9; full $40k → $1.2M story present; "a few minutes a day" ×1 | ⚠️ **Present but buried.** Proof is at the bottom of a repeated 18-card carousel; the "do I have time?" objection is never framed next to the CTA. |
| **2 · Chronic / Desperate Healer** | "20 years of pain healed in minutes", echocardiogram, "not walked for ten years", "rescan the body" | `echocardiogram` ×2, `cardiologist` ×4, `pain` ×7; clinical story cards exist | ⚠️ **Present but buried.** Medical anchors are scattered as unlabeled cards; no "clinical proof" entry point, no reassurance for "I'm too sick to participate". |
| **3 · Advanced Ascensionist** | "Stargate keys", "DNA activation", "Lyra / Andromeda / Sirius", "remembrance", "shred the 3rd Density Matrix" | `stargate` **0**, `dna` **0**, `lyra` **0**, `andromeda` **0**, `sirius` **0**, `matrix` **0** | ❌ **Missing.** The interactive Flower-of-Life hero hints at the cosmic, but the body copy never speaks this persona's language or offers an ascension path. |
| **4 · Skeptical Transitioner** | "Be sovereign", "giving YOU the tools", "is this a cult?", "not a sales pitch", refunds/support transparency | `sovereign` ×7 (as adjective only); `guru` **0**, `tools` **0**, `cult` **0**, `sales pitch` **0**, `refund` **0** | ❌ **Missing.** Directly ignores ICP Strategic Recommendation #3 ("Address the Skeptic Head-On"). "Sovereign" is used as brand flavour, never as an anti-guru guarantee. |

---

## 3. Low-Hanging Fruit (prioritized)

### P0 — Trust & credibility (fix before anything else)
1. **7 broken forms** rendering `Oops! We could not locate your form` — the single worst signal for Persona 4 and Persona 2.
2. **Author "test"** in the testimonial/author strip ("Linda / Libby / Dr Claire Brown / test") — remove or replace.
3. **Copy typos**: `Recnnect with your tribe`, `$1.2 milion` (×2), `innerstand`, double full stops (`reality..`, `peace..`). In a brand selling "technology" and precision, these are cheap credibility leaks.

### P1 — ICP messaging gaps (the highest-leverage design moves)
4. **Add an explicit sovereignty / anti-guru statement**: "We give YOU the tools — you never need Jerry." Answers Persona 4's exact objection and honours the voice chart.
5. **Give Persona 3 a real path**: remembrance, galactic initiations, Stargate keys/codes — connected to the existing Flower-of-Life hero rather than abandoned after the first screen.
6. **Surface proof by outcome, not chronology**: tag clinical anchors (echocardiogram, 20 years of pain) and business anchors ($40k → $1.2M) so Personas 1 & 2 find their proof in one glance.

### P2 — Structure & conversion
7. **Deduplicate**: "What is Energy Healing?" appears **twice** with different copy; all **18** testimonials appear **exactly twice**; the free-reset CTA appears multiple times with 3 different labels. Pick one canonical section per job.
8. **Unify CTA language** around one primary offer ("Get the free Star Magic Reset") and one secondary ("Explore Infinity").
9. **Collapse navigation** from 176 links / 6 mega-menus to 5 clear destinations + utility — directly addressing Persona 1's "decision fatigue / noise" pain point.
10. **Answer "do I have time?"** with "a few minutes a day" next to the primary CTA, not buried in a paragraph.

### P3 — Visual & voice consistency
11. **Consolidate to 2 font families** (editorial display + Inter body) instead of 5 competing families.
12. **Retire stale/promotional chrome** (e.g. the Black Friday banner dated in the 2026/06 asset path) from the evergreen homepage, or make it clearly time-bound.

---

## 4. What to Preserve (do not "fix" what works)

- **Hero headline**: *"There Is A More Powerful Version Of You Beneath The Noise"* — exact, confident, ICP-aligned.
- **Interactive Krystal Flower of Life hero** with 5-path selector — a genuine differentiator and the natural home for Persona 3's cosmic language.
- **"A technology for life"** framing and the "frequency beneath everything" metaphor — the ICP's #1 strategic recommendation.
- **Credibility counters**: 11,000+ facilitators, 85+ countries, a few minutes a day.
- **Verbatim customer VoC**: the stories are powerful; they just need structure and segmentation, not rewriting.

---

## 5. Design Implications → `DESIGN.md`

| Audit finding | Change baked into the redesign |
| --- | --- |
| Persona 4 completely unaddressed | Dedicated **Sovereignty Statement** + explicit "tools, not a guru" copy + free no-payment reset |
| Persona 3 vocabulary absent | Flower-of-Life hero + dedicated Ascension entry card + remembrance / Stargate language |
| Proof buried & duplicated | Single editorial proof grid, tagged by outcome with persona-aligned anchors |
| 7 broken forms / "test" author / typos | All forms inactive by design (per brief), no broken states, clean proofread copy |
| 3 CTA labels / 176 nav links | One primary CTA label; 5-item nav |
| 5 font families | 2-family typographic system |
