// Run: node scripts/optimize-images.mjs
// Converts the icon PNGs in src/assets to right-sized WebP (3x display size)
// and builds the logo / favicon / social preview image in public/.
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const dir = 'src/assets';
const widths = {
  // displayed at 48px
  research: 144, strategic: 144, 'strategic-partnerships': 144,
  execution: 144, strategy: 144, 'speed-radar': 144,
  // displayed at 56px (design-thinking is also shown at 48px)
  'design-thinking': 168, bullhorn: 168, automation: 168,
  conversation: 168, analysis: 168, codetags: 168,
  // floating button, 40px
  whatsapp: 120,
  // footer, 24px / 20px
  instagram: 72, linkedin: 72, twitter: 72,
  portfolio: 60, work: 60, 'customer-service': 60,
  'reading-book': 60, map: 60, 'contact-information': 60, communication: 60,
};

for (const [name, w] of Object.entries(widths)) {
  const src = `${dir}/${name}.png`;
  if (!existsSync(src)) { console.log('skip (already converted)', name); continue; }
  await sharp(src).resize({ width: w }).webp({ quality: 80 }).toFile(`${dir}/${name}.webp`);
  console.log('converted', name);
}

// Logo: shown at 320px on the splash screen -> 640px file, lives in public/ so the URL never changes
await sharp('public/EryxionLogo.jpeg').resize({ width: 640 }).webp({ quality: 82 }).toFile('public/logo.webp');
await sharp('public/EryxionLogo.jpeg').resize({ width: 192 }).png().toFile('public/favicon-192.png');
console.log('logo + favicon done');
