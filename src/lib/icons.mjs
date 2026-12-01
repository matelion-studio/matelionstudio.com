// Icons and illustrations, all inline SVG (no icon font, no extra requests).

// --- Line icons (brand set: 24 px grid, 2 px stroke, rounded ends) -----------
const LINE = {
  website: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/><path d="M6.5 6.5h.01M9 6.5h.01"/>',
  code: '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20.5 20.5M7.5 12l2-2 1.5 1.5 2.5-2.5"/>',
  pen: '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>',
  house: '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4M8 13.5h2M14 13.5h2M8 16.5h2"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  cart: '<path d="M3.5 4.5h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.1l1.5-6.3H6.6"/><circle cx="9.5" cy="19.5" r="1.2"/><circle cx="17" cy="19.5" r="1.2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5 12 13l8.5-6.5"/>',
  phone: '<path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.1A1.5 1.5 0 0 1 5 3.5z"/>',
  chat: '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9l-5 4v-4A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5z"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
  copy: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  gauge: '<path d="M4.6 17a8.5 8.5 0 1 1 14.8 0"/><path d="M12 13.5 16 9"/><circle cx="12" cy="13.5" r="1.2"/>',
  layers: '<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
  key: '<circle cx="8" cy="15.5" r="4"/><path d="m11 12.5 8.5-8.5M16 7.5l2.5 2.5"/>',
};

export function icon(name, { size = 24, className = '', label = '' } = {}) {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="icon ${className}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${LINE[name]}</svg>`;
}

// The mane bracket, used as the site's arrow: a thin, tall chevron.
export function bracket(dir = 'right', className = '') {
  const p = dir === 'right' ? '2,2 8,10 2,18' : '8,2 2,10 8,18';
  return `<svg class="bracket ${className}" viewBox="0 0 10 20" width="7" height="14" aria-hidden="true" focusable="false"><polyline points="${p}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="miter"/></svg>`;
}

// --- Facet glyphs: small pictures cut from triangles, like the lion ----------
const R = '#1746B5', CY = '#22C4E6', I = '#0B1F45', M = '#E9EFF7', W = '#FFFFFF';
const poly = (points, fill) => `<polygon points="${points}" fill="${fill}" stroke="${fill}" stroke-width="0.4" stroke-linejoin="round"/>`;

const GLYPHS = {
  house: [
    poly('5,23 24,6 24,23', R), poly('24,6 43,23 24,23', CY),
    poly('9,23 24,23 9,43', I), poly('24,23 24,43 9,43', R),
    poly('24,23 39,23 39,43', R), poly('24,23 39,43 24,43', I),
    poly('20,43 20,34 24,30.5 28,34 28,43', W),
  ].join(''),
  amphora: [
    poly('19,4 29,4 28,8 20,8', I), poly('20,8 28,8 27,14 21,14', R),
    poly('21,14 24,14 24,20 11,20', CY), poly('24,14 27,14 37,20 24,20', R),
    poly('11,20 24,20 24,28 10,28', R), poly('24,20 37,20 38,28 24,28', CY),
    poly('10,28 24,28 24,38 16,38', I), poly('24,28 38,28 32,38 24,38', R),
    poly('16,38 24,38 24,45', R), poly('24,38 32,38 24,45', I),
    '<polyline points="21,9.5 14.5,10.5 12.5,18.5" fill="none" stroke="#1746B5" stroke-width="2" stroke-linejoin="round"/>',
    '<polyline points="27,9.5 33.5,10.5 35.5,18.5" fill="none" stroke="#1746B5" stroke-width="2" stroke-linejoin="round"/>',
  ].join(''),
  pin: [
    poly('24,3 37,9.5 24,18', CY), poly('37,9.5 38.5,22 24,18', R),
    poly('38.5,22 24,45 24,18', I), poly('24,45 9.5,22 24,18', R),
    poly('9.5,22 11,9.5 24,18', CY), poly('11,9.5 24,3 24,18', R),
    poly('24,12.5 28.8,15.2 28.8,20.8 24,23.5 19.2,20.8 19.2,15.2', W),
  ].join(''),
  globe: [
    poly('24,4 38,12 24,24', CY), poly('38,12 38,36 24,24', R), poly('38,36 24,44 24,24', I),
    poly('24,44 10,36 24,24', R), poly('10,36 10,12 24,24', CY), poly('10,12 24,4 24,24', R),
  ].join(''),
  bolt: [
    poly('27,3 12,27 23,27', CY), poly('27,3 23,27 30,21', R),
    poly('21,45 36,21 25,21', R), poly('21,45 25,21 18,27', I),
  ].join(''),
};

export function glyph(name, { size = 48, className = '' } = {}) {
  return `<svg class="glyph ${className}" viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" focusable="false">${GLYPHS[name]}</svg>`;
}

// --- The Pula Arena, cut into facets (footer) --------------------------------
// The wall is an ellipse seen from the front: arches are spaced by angle, so
// they narrow towards the sides the way the real amphitheatre does.
export function arena() {
  const W0 = 1200, H = 150, cx = 600, Rx = 470, base = 148, t1 = 104, t2 = 64, top = 42;
  const n = 26, tMax = (84 * Math.PI) / 180, dT = (2 * tMax) / n;
  const X = (t) => cx + Rx * Math.sin(t);
  const f = (v) => v.toFixed(1);
  const mix = (a, b, k) => Math.round(a + (b - a) * k);
  let wall = '', holes = '';
  for (let k = 0; k < n; k++) {
    const t0 = -tMax + k * dT, t1a = t0 + dT, tc = t0 + dT / 2;
    const xa = X(t0), xb = X(t1a);
    // Facets lighter where the wall faces the viewer, darker towards the sides.
    const light = Math.cos(tc);
    const c1 = `rgb(${mix(13, 27, light)},${mix(33, 58, light)},${mix(74, 120, light)})`;
    const c2 = `rgb(${mix(12, 22, light)},${mix(30, 50, light)},${mix(68, 106, light)})`;
    const up = k % 2 === 0;
    wall += `<polygon points="${f(xa)},${base} ${f(up ? xa : xb)},${top} ${f(xb)},${base}" fill="${c1}" stroke="${c1}" stroke-width=".6"/>`;
    wall += `<polygon points="${f(up ? xa : xb)},${top} ${f(up ? xb : xa)},${top} ${f(up ? xb : xa)},${base}" fill="${c2}" stroke="${c2}" stroke-width=".6"/>`;
    // Openings: two tiers of faceted arches, small square windows on top.
    const half = (xb - xa) * 0.3, m = X(tc);
    if (half < 1.2) continue;
    const arch = (yb, yt) => `<polygon points="${f(m - half)},${yb} ${f(m - half)},${f(yt + half * 0.9)} ${f(m - half * 0.45)},${yt} ${f(m + half * 0.45)},${yt} ${f(m + half)},${f(yt + half * 0.9)} ${f(m + half)},${yb}"/>`;
    holes += arch(base - 5, t1 + 9) + arch(t1 - 5, t2 + 8);
    holes += `<rect x="${f(m - half * 0.62)}" y="${top + 8}" width="${f(half * 1.24)}" height="9"/>`;
  }
  // Two of the four stair towers, standing proud of the wall.
  const towers = [-0.9, 0.9].map((t) => {
    const x = X(t), w = 30 * Math.cos(t) + 8;
    return `<polygon points="${f(x - w / 2)},${base} ${f(x - w / 2)},${top - 12} ${f(x + w / 2)},${top - 12} ${f(x + w / 2)},${base}" fill="#18346F"/>`
      + `<polygon points="${f(x - w / 2)},${top - 12} ${f(x + w / 2)},${top - 12} ${f(x)},${top - 4}" fill="#1F4185"/>`;
  }).join('');
  return `<svg class="arena" viewBox="0 0 ${W0} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">`
    + wall + `<g fill="#0B1F45">${holes}</g>` + towers
    + `<rect x="0" y="${base}" width="${W0}" height="1.5" fill="#22C4E6"/></svg>`;
}
