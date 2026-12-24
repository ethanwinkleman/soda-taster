import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svg = readFileSync(join(__dirname, '../public/favicon.svg'));

// Apple Touch Icon — 180×180 PNG for Safari iOS
// iOS rounds the corners itself and paints transparent pixels black, so this one gets a
// square, opaque background. Bump the -vN suffix when the artwork changes (here, in
// index.html and in vite.config.ts) so Safari does not reuse a cached icon.
const squareSvg = Buffer.from(svg.toString().replace(' rx="14"', ''));
await sharp(squareSvg).resize(180, 180).flatten({ background: '#ff3d78' }).png()
  .toFile(join(__dirname, '../public/apple-touch-icon-v2.png'));
console.log('✓ apple-touch-icon-v2.png (180×180)');

// PWA icons required by Android install prompt
await sharp(svg).resize(192, 192).png().toFile(join(__dirname, '../public/icon-192.png'));
console.log('✓ icon-192.png (192×192)');

await sharp(svg).resize(512, 512).png().toFile(join(__dirname, '../public/icon-512.png'));
console.log('✓ icon-512.png (512×512)');
