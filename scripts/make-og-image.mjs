// Run: node scripts/make-og-image.mjs  -> public/og-image.jpg (1200x630 social preview)
import sharp from 'sharp';

const logo = await sharp('public/EryxionLogo.jpeg').resize(300, 300).png().toBuffer();
const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#000000"/>
  <rect x="0" y="0" width="1200" height="6" fill="#D4AF37"/>
  <text x="520" y="250" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" letter-spacing="9" fill="#D4AF37">ERYXION</text>
  <text x="520" y="330" font-family="DejaVu Sans, Arial, sans-serif" font-size="52" font-weight="bold" fill="#FFFFFF">Digital Marketing &amp;</text>
  <text x="520" y="395" font-family="DejaVu Sans, Arial, sans-serif" font-size="52" font-weight="bold" fill="#FFFFFF">Web Development</text>
  <text x="520" y="460" font-family="DejaVu Sans, Arial, sans-serif" font-size="26" fill="#B3B3B3">Branding · Websites · Consulting · Automation</text>
  <text x="520" y="540" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" fill="#D4AF37">eryxion.in</text>
</svg>`;
await sharp(Buffer.from(svg))
  .composite([{ input: logo, left: 130, top: 165 }])
  .jpeg({ quality: 85 })
  .toFile('public/og-image.jpg');
console.log('og-image.jpg created');
