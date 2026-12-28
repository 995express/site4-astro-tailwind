/**
 * Local asset pipeline — `image-optimization` skill in action.
 *
 * Takes originals downloaded from the public Star Magic CDN and emits
 * right-sized AVIF + WebP (+ JPEG fallback for hero photos) into public/assets/,
 * plus a manifest consumed by the site so every <img> has exact dimensions.
 *
 * Usage: node scripts/optimize-assets.mjs <source-dir>
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const [sourceDir = '/tmp/opencode/assets-raw'] = process.argv.slice(2);
const root = process.cwd();
const outDir = path.join(root, 'public/assets');
const manifestPath = path.join(root, 'src/data/assets.json');

const NAMES = {
  'infinity.jpg': 'hero-infinity',
  'healing.jpg': 'hero-healing',
  'training.jpg': 'hero-training',
  'events.jpg': 'hero-events',
  'business.jpg': 'hero-business',
  'earth.webp': 'hero-earth',
  'prism.webp': 'hero-prism',
  'Smh_logo_new.webp': 'brand-logo',
  'smh-logo.webp': 'brand-logo-compact',
  'dr-jerry-signature-e1788780042471.png': 'jerry-signature',
  'cropped-starmagic-fav-192x192.jpeg': 'favicon',
  'Explore_star_magic_jery.jpg': 'jerry-portrait',
  'Infinity-Membership-robaa22sskfu8ssmv9o5samf8xe76gfm7nvm0p6hs8.webp': 'pillar-infinity',
  'Live-Events-Healing-scaled-robafdtvirqc1923rkk1wy8gfj52spkuy0ynx5a6iw.webp': 'pillar-events',
  'Facilitator-Training-robaferpplrmcv0qm2yohfzx0x0g0eola5m5ef8sco.webp': 'pillar-training',
  'sue_testimonial.webp': 'portrait-sue',
};

const PORTRAITS = new Set([
  'libby.webp', 'Wendy.webp', 'Chipo.webp', 'Kathryn.webp', 'Claudia_Wilson.webp',
  'Marianne-Craclunescu.webp', 'Mary-DeRosa.webp', 'joe_manili.webp', 'alina.webp',
  'Lauren.webp', 'Nada-Haarb.png', 'Dave-Trilles.webp', 'Ambar-Biswas-1.webp',
]);

const PRESS = new Set([
  'forbes.webp', 'Gaia.webp', 'GQ.webp', 'LA_tribune.png', 'the-washington-times-logo.webp',
  'Daily-Mirror.webp', 'msn.webp', 'AP-news.webp', 'fox-interviewer.webp',
  'GRIT-DAILY.webp', 'disrupt.webp', 'soul-and-spirit.webp',
]);

function stemFor(file) {
  if (NAMES[file]) return NAMES[file];
  const base = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (PORTRAITS.has(file)) return `portrait-${base}`;
  if (PRESS.has(file)) return `press-${base}`;
  return base;
}

async function emit(buffer, file, format, quality) {
  const pipeline = sharp(buffer).rotate();
  let out;
  if (format === 'avif') out = await pipeline.avif({ quality, effort: 4 }).toBuffer();
  else if (format === 'webp') out = await pipeline.webp({ quality, effort: 5 }).toBuffer();
  else out = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
  await fs.writeFile(path.join(outDir, file), out);
  return out.length;
}

const files = (await fs.readdir(sourceDir)).sort();
const manifest = {};

for (const file of files) {
  const stem = stemFor(file);
  const rawPath = path.join(sourceDir, file);
  const raw = await fs.readFile(rawPath);
  const meta = await sharp(raw).metadata();
  const isHero = stem.startsWith('hero-') && meta.width >= 1000;
  const isPhoto = stem.startsWith('pillar-') || stem === 'jerry-portrait' || stem === 'hero-earth' || stem === 'hero-prism';
  const isLogo = stem.startsWith('press-') || stem.startsWith('brand-') || stem === 'jerry-signature';
  const isPortrait = stem.startsWith('portrait-');
  const isFavicon = stem === 'favicon';

  const entry = { width: meta.width, height: meta.height, variants: {} };

  if (isHero) {
    // Responsive AVIF + WebP sets + one JPEG fallback for the LCP hero image.
    entry.srcset = {};
    for (const w of [640, 960, 1280]) {
      if (w > meta.width + 8) continue;
      for (const format of ['avif', 'webp']) {
        const name = `${stem}-${w}.${format}`;
        entry.variants[name] = await emit(raw, name, format, format === 'avif' ? 58 : 78);
        (entry.srcset[format] ??= []).push({ src: `/assets/${name}`, width: w });
      }
    }
    const jpg = `${stem}-960.jpg`;
    entry.variants[jpg] = await emit(raw, jpg, 'jpeg', 82);
    entry.fallback = `/assets/${jpg}`;
  } else if (isPhoto || isPortrait || isFavicon) {
    const maxWidth = isPhoto ? 640 : isFavicon ? 192 : 128;
    const quality = isPhoto ? 64 : 78;
    for (const format of ['avif', 'webp']) {
      const name = `${stem}.${format}`;
      const bytes = await emit(raw, name, format, quality);
      // AVIF is sometimes larger on tiny assets — keep only the smaller format.
      if (format === 'avif' && isPortrait && bytes > 2048) continue;
      entry.variants[name] = bytes;
    }
    entry.fallback = `/assets/${stem}.webp`;
  } else if (isLogo) {
    // Lossless WebP keeps logo/press-mark edges crisp; cap oversized masters.
    const resized = meta.width > 400
      ? await sharp(raw).resize({ width: 400, withoutEnlargement: true }).png().toBuffer()
      : raw;
    const finalMeta = await sharp(resized).metadata();
    entry.width = finalMeta.width;
    entry.height = finalMeta.height;
    const name = `${stem}.webp`;
    entry.variants[name] = await emit(resized, name, 'webp', 95);
    entry.fallback = `/assets/${name}`;
  } else {
    const name = `${stem}.webp`;
    entry.variants[name] = await emit(raw, name, 'webp', 82);
    entry.fallback = `/assets/${name}`;
  }

  manifest[stem] = entry;
}

await fs.mkdir(path.dirname(manifestPath), { recursive: true });
await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

const count = Object.keys(manifest).length;
const totalBytes = Object.values(manifest).reduce(
  (sum, e) => sum + Object.values(e.variants).reduce((a, b) => a + b, 0), 0,
);
console.log(`Optimized ${count} assets → ${outDir} (${(totalBytes / 1024).toFixed(0)} KB total across all variants)`);
console.log(`Manifest → ${manifestPath}`);
