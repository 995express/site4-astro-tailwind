# Star Magic Healing — Astro + Tailwind Redesign

A Phase-by-phase redesign exercise driven by `DESIGN.md` (brief + design goal) and `docs/ICP_GAP_AUDIT.md` (verified baseline). Skill usage is documented in `docs/BUILD_LOG.md`.

## Commands

```bash
npm install          # install dependencies
npm run dev          # local dev server
npm run build        # static build → dist/ (Cloudflare Pages ready)
npm run preview      # preview dist/ locally
node scripts/optimize-assets.mjs /tmp/opencode/assets-raw   # regenerate optimized assets + manifest
```

## Structure

- `DESIGN.md` — brief, design goal, persona map, visual direction, IA
- `docs/ICP_GAP_AUDIT.md` — live-site × ICP gap audit
- `docs/BUILD_LOG.md` — annotated skill-stacking log
- `docs/COMPONENTS.md` — component & state specifications
- `tokens/tokens.json` — three-layer token source of truth (regenerate `src/styles/tokens.css` with `node /home/user/.opencode/skills/design-system/scripts/generate-tokens.cjs --config tokens/tokens.json -o src/styles/tokens.css`)
- `src/styles/tokens.css` — generated primitive / semantic / component CSS variables
- `src/styles/global.css` — Tailwind v4 `@theme inline` bridges + component classes
- `src/data/assets.json` — generated image manifest (dimensions + variants)
- `scripts/optimize-assets.mjs` — local asset optimization pipeline
- `public/assets/` — self-hosted AVIF/WebP/JPEG assets
- `public/_headers` — Cloudflare long-cache headers for hashed/asset files

All links and forms are intentionally inactive for this practice build.
