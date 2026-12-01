// Optional helper: renders the PNG icons and social preview images into
// src/assets/img. Needs Playwright (npm i -D playwright && npx playwright install chromium).
// The site build does not need this; run it only when the lion or the taglines change.
//   node tools/make-images.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { lion, lionFile } from '../src/lib/lion.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IMG = join(ROOT, 'src/assets/img');
const FONT = pathToFileURL(join(ROOT, 'src/assets/fonts/sora-latin.woff2')).href;
const FONT_EXT = pathToFileURL(join(ROOT, 'src/assets/fonts/sora-latin-ext.woff2')).href;
mkdirSync(IMG, { recursive: true });

// Seeded triangles for the dark facet background.
function facets(w, h, cell) {
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const cols = Math.ceil(w / cell) + 2, rows = Math.ceil(h / cell) + 2, pts = [];
  for (let j = 0; j <= rows; j++) { pts[j] = []; for (let i = 0; i <= cols; i++) pts[j][i] = [(i - 1) * cell + (rnd() - 0.5) * cell * 0.75, (j - 1) * cell + (rnd() - 0.5) * cell * 0.75]; }
  const lx = w * 0.78, ly = h * 0.45, R = Math.max(w, h) * 0.45;
  let out = '';
  const tri = (a, b, c) => {
    const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3, s = rnd();
    let k = Math.max(0, 1 - Math.hypot(cx - lx, cy - ly) / R); k = k * k * (3 - 2 * k);
    const mix = (x, y, t) => Math.round(x + (y - x) * t);
    let r = mix(11, 17, s * 0.9), g = mix(31, 41, s * 0.9), bl = mix(69, 88, s * 0.9);
    const kk = k * (0.3 + s * 0.28); r = mix(r, 23, kk); g = mix(g, 70, kk); bl = mix(bl, 181, kk);
    const col = `rgb(${r},${g},${bl})`;
    out += `<polygon points="${a.join(',')} ${b.join(',')} ${c.join(',')}" fill="${col}" stroke="${col}" stroke-width="1"/>`;
  };
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i], d = pts[j + 1][i + 1];
    if ((i + j) % 2) { tri(a, b, d); tri(a, d, c); } else { tri(a, b, c); tri(b, d, c); }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0">${out}</svg>`;
}

const base = (w, h, inner) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Sora;src:url('${FONT}') format('woff2');font-weight:400 700}
@font-face{font-family:Sora;src:url('${FONT_EXT}') format('woff2');font-weight:400 700;unicode-range:U+0100-02BA}
html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:#0B1F45;font-family:Sora,sans-serif}
</style></head><body>${inner}</body></html>`;

const og = (lang) => {
  const t = lang === 'hr'
    ? { l1: 'Web stranice', l2: 'koje vode.', sub: 'Brze, višejezične web stranice iz Pule, Istra' }
    : { l1: 'Websites', l2: 'built to lead.', sub: 'Fast, multilingual websites from Pula, Istria' };
  return base(1200, 630, `${facets(1200, 630, 110)}
  <div style="position:absolute;left:84px;top:72px;display:flex;align-items:center;gap:14px;color:#fff">
    ${lion({ variant: 'reversed', width: 44, height: 48 })}
    <div style="display:grid;gap:5px;line-height:1"><span style="font-size:26px;font-weight:600;letter-spacing:-0.035em">Matelion</span><span style="font-size:9px;font-weight:500;letter-spacing:.52em;color:#22C4E6">STUDIO</span></div>
  </div>
  <div style="position:absolute;left:72px;top:190px;display:grid;grid-template-columns:auto auto auto;column-gap:16px;color:#fff;font-size:92px;font-weight:600;letter-spacing:-0.045em;line-height:.98">
    <svg viewBox="0 0 20 100" preserveAspectRatio="none" style="width:24px;height:100%"><polyline points="18,1 3,50 18,99" fill="none" stroke="#22C4E6" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
    <div style="padding:10px 0 14px"><div>${t.l1}</div><div>${t.l2}</div></div>
    <svg viewBox="0 0 20 100" preserveAspectRatio="none" style="width:24px;height:100%"><polyline points="2,1 17,50 2,99" fill="none" stroke="#22C4E6" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
  </div>
  <div style="position:absolute;left:86px;bottom:78px;color:#E9EFF7;font-size:28px;letter-spacing:-0.01em">${t.sub}</div>
  <div style="position:absolute;right:70px;top:110px;width:330px">${lion({ variant: 'reversed', width: 330, height: 363 })}</div>`);
};

const icon = (size, rounded) => base(size, size, `<div style="width:${size}px;height:${size}px;display:grid;place-items:center;background:#0B1F45;${rounded ? 'border-radius:22%;' : ''}">${lion({ variant: 'reversed', width: Math.round(size * 0.62), height: Math.round(size * 0.68) })}</div>`);

const browser = await chromium.launch();
const shots = [
  ['og-en.png', 1200, 630, og('en')],
  ['og-hr.png', 1200, 630, og('hr')],
  ['apple-touch-icon.png', 180, 180, icon(180, false)],
  ['icon-192.png', 192, 192, icon(192, false)],
  ['icon-512.png', 512, 512, icon(512, false)],
];
for (const [name, w, h, html] of shots) {
  const tmp = join(IMG, `_tmp_${name}.html`);
  writeFileSync(tmp, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(IMG, name), omitBackground: false });
  await page.close();
  (await import('node:fs')).unlinkSync(tmp);
  console.log('wrote', name);
}
await browser.close();
writeFileSync(join(IMG, 'mark.svg'), lionFile({ variant: 'color', size: 200 }));
