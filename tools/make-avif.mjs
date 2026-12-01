// Optional helper: writes AVIF copies of the screenshots in src/assets/img/work
// (about a third smaller than WebP). Skips files that already have one.
// Needs sharp:  npm i -D sharp      Run:  node tools/make-avif.mjs
import { readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const sharp = createRequire(import.meta.url)('sharp');
const DIR = join(dirname(fileURLToPath(import.meta.url)), '../src/assets/img/work');
let n = 0;
for (const f of readdirSync(DIR).filter((x) => x.endsWith('.webp'))) {
  const out = join(DIR, f.replace(/\.webp$/, '.avif'));
  if (existsSync(out)) continue;
  const phone = /-(390|780)\.webp$/.test(f);
  await sharp(join(DIR, f)).avif({ quality: phone ? 54 : 52, effort: 5 }).toFile(out);
  n++;
}
console.log(`${n} AVIF files written to ${DIR}`);
