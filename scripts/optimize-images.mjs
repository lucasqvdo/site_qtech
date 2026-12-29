import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const out = path.join(root, 'public', 'optimized');
await mkdir(out, { recursive: true });

for (const n of [1, 2, 3]) {
  for (const width of [768, 1280, 1536]) {
    await sharp(path.join(root, `public/hero${n}-bg.png`))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72, effort: 5 })
      .toFile(path.join(out, `hero${n}-${width}.webp`));
  }
}
for (const width of [240, 512]) {
  await sharp(path.join(root, 'public/logo.png'))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 85, effort: 5 })
    .toFile(path.join(out, `logo-${width}.webp`));
}
for (const size of [192, 512]) {
  await sharp(path.join(root, 'public/icon.png'))
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(out, `icon-${size}.png`));
}
await sharp(path.join(root, 'public/lucas.jpeg'))
  .resize({ width: 512, withoutEnlargement: true })
  .webp({ quality: 78, effort: 5 })
  .toFile(path.join(out, 'lucas-512.webp'));
console.log('Imagens otimizadas em public/optimized');
