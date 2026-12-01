// The Matelion lion, drawn from the brand file (viewBox 0 0 200 220).
// Seven facets per side; the right side mirrors the left (x -> 200 - x).

const LEFT = [
  [[100, 2], [84, 24], [70, 62], [100, 56]],                         // crest
  [[84, 24], [58, 12], [30, 40], [70, 62]],                          // upper mane
  [[30, 40], [70, 62], [60, 104], [6, 106]],                         // mane, upper chevron
  [[6, 106], [60, 104], [70, 132], [34, 172]],                       // mane, lower chevron
  [[34, 172], [70, 132], [100, 216]],                                // beard
  [[70, 132], [86, 148], [100, 152], [100, 216]],                    // chin
  [[100, 56], [70, 62], [60, 104], [70, 132], [86, 148], [100, 152]], // face
];
const mirror = (pts) => pts.map(([x, y]) => [200 - x, y]);
const RIGHT = LEFT.map(mirror);

const C = { ink: '#0B1F45', royal: '#1746B5', cyan: '#22C4E6', mist: '#E9EFF7', white: '#FFFFFF' };

// Brand colourways. Index = facet number (0-6) for left and right halves.
const PALETTES = {
  color: {
    left: [C.royal, C.ink, C.royal, C.ink, C.royal, C.ink, C.mist],
    right: [C.cyan, C.royal, C.cyan, C.royal, C.cyan, C.royal, C.white],
    feature: C.ink,
  },
  reversed: {
    left: [C.cyan, C.royal, C.cyan, C.royal, C.cyan, C.royal, C.mist],
    right: [C.royal, C.cyan, C.royal, C.cyan, C.royal, C.cyan, C.white],
    feature: C.ink,
  },
};

const pts = (p) => p.map(([x, y]) => `${x},${y}`).join(' ');
const centroid = (p) => {
  const n = p.length;
  return [p.reduce((s, q) => s + q[0], 0) / n, p.reduce((s, q) => s + q[1], 0) / n];
};

// Facets in the order they assemble: crest first, face last, sides interleaved.
function facets(variant) {
  const pal = PALETTES[variant] || PALETTES.reversed;
  const list = [];
  for (let i = 0; i < 7; i++) {
    list.push({ p: LEFT[i], fill: pal.left[i], side: 'l', i });
    list.push({ p: RIGHT[i], fill: pal.right[i], side: 'r', i });
  }
  return { list, feature: pal.feature };
}

function features(color, { eyesClass = 'lion-eyes' } = {}) {
  return `<g class="${eyesClass}" fill="${color}"><polygon points="64,80 90,89 73,94"/><polygon points="136,80 110,89 127,94"/></g>`
    + `<g class="lion-muzzle"><polygon points="84,112 116,112 100,128" fill="${color}"/>`
    + `<polyline points="88,143 100,136 112,143" fill="none" stroke="${color}" stroke-width="3.5"/>`
    + `<line x1="100" y1="126" x2="100" y2="136" stroke="${color}" stroke-width="3.5"/></g>`;
}

/**
 * The lion mark.
 * @param {object} o
 * @param {'color'|'reversed'} o.variant
 * @param {boolean} o.animate  facets assemble on load (CSS, respects reduced motion)
 * @param {string} o.label     accessible name; omit for decorative use
 */
export function lion({ variant = 'reversed', width, height, className = '', label = '', animate = false } = {}) {
  const { list, feature } = facets(variant);
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  const size = width ? ` width="${width}" height="${height || Math.round(width * 1.1)}"` : '';
  const polys = list.map((f, n) => {
    let style = '';
    if (animate) {
      const [cx, cy] = centroid(f.p);
      const dx = cx - 100, dy = cy - 112;
      const len = Math.hypot(dx, dy) || 1;
      const tx = ((dx / len) * 34).toFixed(1), ty = ((dy / len) * 34).toFixed(1);
      const r = (f.side === 'l' ? -1 : 1) * (12 + (f.i % 3) * 6);
      const d = 120 + Math.floor(n / 2) * 70 + (f.side === 'r' ? 35 : 0);
      style = ` style="--tx:${tx}px;--ty:${ty}px;--r:${r}deg;--d:${d}ms"`;
    }
    return `<polygon class="facet" points="${pts(f.p)}" fill="${f.fill}" stroke="${f.fill}"${style}/>`;
  }).join('');
  return `<svg class="lion${animate ? ' lion--assemble' : ''} ${className}" viewBox="0 0 200 220"${size} ${a11y}>`
    + `<g stroke-width="0.6" stroke-linejoin="round">${polys}</g>`
    + `<g class="lion-features">${features(feature)}</g></svg>`;
}

// Every distinct corner of the lion, for the "points" stage of the process drawing.
function vertices() {
  const seen = new Map();
  [...LEFT, ...RIGHT].forEach((p) => p.forEach(([x, y]) => seen.set(`${x},${y}`, [x, y])));
  return [...seen.values()];
}

/**
 * The lion in four build stages for the process section.
 * Stage is set with data-stage="1".."4" on the svg (static) or by script (sticky version).
 */
export function processLion({ stage = 4, className = '', label = '' } = {}) {
  const { list, feature } = facets('reversed');
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  const dots = vertices().map(([x, y], n) => `<circle cx="${x}" cy="${y}" r="2.6" style="--n:${n}"/>`).join('');
  const wire = list.map((f, n) => `<polygon points="${pts(f.p)}" pathLength="100" style="--n:${n}"/>`).join('');
  const fill = list.map((f, n) => `<polygon points="${pts(f.p)}" fill="${f.fill}" stroke="${f.fill}" style="--n:${n}"/>`).join('');
  return `<svg class="plion ${className}" viewBox="-8 -8 216 236" data-stage="${stage}" ${a11y}>`
    + `<g class="plion-fill" stroke-width="0.6" stroke-linejoin="round">${fill}</g>`
    + `<g class="plion-wire" fill="none" stroke-linejoin="round">${wire}</g>`
    + `<g class="plion-dots">${dots}</g>`
    + `<g class="plion-face">${features(feature, { eyesClass: 'plion-eyes' })}</g></svg>`;
}

// Header / footer lockup: mark + wordmark.
export function logo({ variant = 'reversed', size = 40 } = {}) {
  return `<span class="logo logo--${variant}">${lion({ variant, width: Math.round(size * 0.91), height: size, className: 'logo-mark' })}`
    + `<span class="logo-word"><span class="logo-name">Matelion</span><span class="logo-studio">Studio</span></span></span>`;
}

// Raw SVG files (favicon, icons) built from the same geometry.
export function lionFile({ variant = 'color', background = null, pad = 0, rx = 0, size = 200 } = {}) {
  const { list, feature } = facets(variant);
  const polys = list.map((f) => `<polygon points="${pts(f.p)}" fill="${f.fill}" stroke="${f.fill}"/>`).join('');
  const vb = { x: -pad, y: -pad + (background ? -10 : 0), w: 200 + pad * 2, h: 220 + pad * 2 };
  if (background) { vb.w = vb.h = 220 + pad * 2; vb.x = -10 - pad; vb.y = -pad; }
  const bg = background ? `<rect x="${vb.x}" y="${vb.y}" width="${vb.w}" height="${vb.h}" rx="${rx}" fill="${background}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" width="${size}" height="${Math.round(size * vb.h / vb.w)}">`
    + bg + `<g stroke-width="0.6" stroke-linejoin="round">${polys}</g>${features(feature)}</svg>`;
}
