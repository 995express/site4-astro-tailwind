# Cloudflare Pages Deployment

Target: https://github.com/995express/site4-astro-tailwind.git
Framework: Astro 7.5.3 (static output) + Tailwind CSS v4

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22.23.4` (set `NODE_VERSION=22` in Pages environment variables) |
| Framework preset | None (static HTML) |

No Cloudflare adapter is installed — Astro emits plain static HTML/CSS/JS into `dist/`, which Cloudflare Pages serves directly. The current Astro docs confirm `@astrojs/cloudflare` no longer supports Pages (Workers only), so the adapter-free static build is the correct target.

## Deployment steps

1. Push this repo to GitHub: `git remote add origin https://github.com/995express/site4-astro-tailwind.git`
2. In Cloudflare Pages: Create application → Import a repository → select `995express/site4-astro-tailwind`
3. Set the build command and output directory above
4. Add environment variable `NODE_VERSION=22`
5. Save and Deploy

## Local verification

```bash
npm install
npm run build        # produces dist/ (Cloudflare Pages ready)
npm run preview      # serve dist/ locally to inspect
```

## What ships

- `dist/index.html` — the full homepage (11 sections, all links/forms inactive per brief)
- `dist/_astro/fonts/*.woff2` — self-hosted Playfair Display + Inter (~128 KB, zero third-party requests)
- `dist/_astro/*.css` — Tailwind v4 output + generated design tokens
- `public/assets/*` — right-sized AVIF/WebP/JPEG images with long cache headers (`public/_headers`)

## Skill log

See `docs/BUILD_LOG.md` for the annotated record of which skill was used at each phase and why.
