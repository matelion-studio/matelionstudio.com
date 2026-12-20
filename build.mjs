#!/usr/bin/env node
// =============================================================================
// Matelion Studio site builder. No dependencies, Node 18 or newer.
//   node build.mjs            build into ./dist
// Output is plain static HTML, CSS and JS: upload ./dist to any host.
// =============================================================================
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';

import config from './site.config.mjs';
import { LANGS, ROUTES, createContext, publicPath } from './src/lib/i18n.mjs';
import { renderPage, HEAD_SCRIPT } from './src/lib/layout.mjs';
import { lionFile } from './src/lib/lion.mjs';

import home from './src/pages/home.mjs';
import work from './src/pages/work.mjs';
import caseStudy from './src/pages/case.mjs';
import services from './src/pages/services.mjs';
import studio from './src/pages/studio.mjs';
import contact from './src/pages/contact.mjs';
import privacy from './src/pages/privacy.mjs';
import notFound from './src/pages/notfound.mjs';
import audiencePage from './src/pages/audience.mjs';
import usPage from './src/pages/us.mjs';
import { US_PAGES } from './src/data/us-pages.mjs';
import { PROJECTS } from './src/data/projects.mjs';
import { AUDIENCES } from './src/data/audiences.mjs';
import { PACKAGES, FAQ, VILLA_DIRECT } from './src/data/offer.mjs';
import { faqText, pilotActive, pilotDate } from './src/lib/sections.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'dist');

const PAGES = {
  home, work,
  ...Object.fromEntries(PROJECTS.map((p) => [p.key, caseStudy(p.key)])),
  services,
  ...Object.fromEntries(AUDIENCES.map((a) => [a.key, audiencePage(a.key)])),
  ...Object.fromEntries(US_PAGES.map((p) => [p.key, usPage(p.key)])),
  studio, contact, privacy, notFound,
};

// Warn about details that still need filling in before launch.
const placeholders = Object.entries(config.legal).filter(([, v]) => !v || /^\[|\]$/.test(v.trim())).map(([k]) => k);
if (placeholders.length) console.warn(`Legal details still missing in site.config.mjs (hidden from the footer until filled in): ${placeholders.join(', ')}`);

const write = (file, content) => {
  const path = join(OUT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
};

// 1. Clean and copy static assets.
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });
if (existsSync(join(SRC, 'static'))) cpSync(join(SRC, 'static'), OUT, { recursive: true });

// 2. Icons drawn from the lion geometry.
write('assets/favicon.svg', lionFile({ variant: 'color', size: 64 }));

// 3. Pages.
const rendered = {};
for (const [key, render] of Object.entries(PAGES)) {
  // Pages listed with only one language (the US pages) are built in that language only.
  const langs = key === 'notFound' ? ['en'] : LANGS.filter((l) => ROUTES[key][l]);
  for (const lang of langs) {
    const ctx = createContext({ page: key, lang, config });
    const html = renderPage(ctx, render(ctx));
    rendered[ROUTES[key][lang]] = html;
  }
}

// 4. Fallback numbers for "Measured on this page" (used only without JavaScript).
const kb = (n) => Math.round(n / 1024);
const gz = (s) => gzipSync(s).length;
const css = readFileSync(join(OUT, 'assets/css/style.css'));
const js = readFileSync(join(OUT, 'assets/js/main.js'));
const fontSize = (f) => statSync(join(OUT, 'assets/fonts', f)).size;
const imgSize = (name) => {
  const avif = join(OUT, `assets/img/work/${name}.avif`);
  return statSync(existsSync(avif) ? avif : join(OUT, `assets/img/work/${name}.webp`)).size;
};
for (const lang of LANGS) {
  const file = ROUTES.home[lang];
  let html = rendered[file];
  // The home page shows every project as a laptop + phone pair.
  const imgs = PROJECTS.reduce((s, p) => s + imgSize(`${p.shots.desktop[lang]}-720`) + imgSize(`${p.shots.phone[lang]}-390`), 0);
  const total = gz(html) + gz(css) + gz(js) + fontSize('sora-latin.woff2') + (lang === 'hr' ? fontSize('sora-latin-ext.woff2') : 0) + imgs;
  const requests = 1 + 1 + 1 + (lang === 'hr' ? 2 : 1) + 1 + PROJECTS.length * 2;
  html = html.replace('{{HOME_WEIGHT}}', `≈ ${kb(total)} KB`).replace('{{HOME_REQUESTS}}', `≈ ${requests}`);
  rendered[file] = html;
}
// Version CSS and JS by content, so browsers can cache them for a year and still
// pick up every change straight away.
const ver = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
const cssV = ver(css);
const jsV = ver(js);
for (const [file, html] of Object.entries(rendered)) {
  write(file, html
    .replace(/(assets\/css\/style\.css)"/g, `$1?v=${cssV}"`)
    .replace(/(assets\/js\/main\.js)"/g, `$1?v=${jsV}"`));
}

// 5. Search engine files.
const pagesForSitemap = Object.keys(ROUTES).filter((k) => k !== 'notFound');
const url = (k, l) => config.siteUrl + publicPath(ROUTES[k][l], config.linkStyle);
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pagesForSitemap.flatMap((k) => { const ls = LANGS.filter((l) => ROUTES[k][l]); return ls.map((l) => `  <url>
    <loc>${url(k, l)}</loc>
    <lastmod>${today}</lastmod>${ls.length > 1 ? '\n' + ls.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${url(k, a)}"/>`).join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url(k, 'en')}"/>` : ''}
  </url>`); }).join('\n')}
</urlset>
`);
// Every crawler is welcome: search engines and answer engines alike.
write('robots.txt', config.draft
  ? `# Draft: the site is not public yet. Set draft: false in site.config.mjs on launch day.\nUser-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${config.siteUrl}sitemap.xml\n`);

// llms.txt: a plain-text summary of the studio for answer engines (https://llmstxt.org).
{
  const en = createContext({ page: 'services', lang: 'en', config });
  const hr = createContext({ page: 'services', lang: 'hr', config });
  const link = (ctx, k, label) => `- [${label}](${ctx.abs(k)})`;
  const tel = config.phone ? `\n- Phone: ${config.phone}` : '';
  write('llms.txt', `# Matelion Studio

> Matelion Studio is a one-developer web studio in Pula, Istria, Croatia, run by ${config.founder}. Its one product, Villa Direct, is a website for owners who run their own holiday house or villa (one to six units) around Pula: Croatian, English and German on the owner's own domain, prices and a calendar, a QR guest guide, a Google profile and the first year of care. The owner sees an example of their own house before paying anything. Domain, hosting and code are in the owner's name.

## Key facts

- Location: Pula, Istria, Croatia. Works with houses in Pula, Medulin, Fažana, Vodnjan, Ližnjan and Marčana.
- Languages: Croatian and English. Client websites are in Croatian, English and German.
- Villa Direct: ${en.euro(config.villaDirect.list)} with the first year of care included.${pilotActive(config) ? ` Pilot price ${en.euro(config.villaDirect.pilot)} for deposits paid by ${pilotDate(en)}, at most ${config.villaDirect.pilotSpots} houses.` : ''} After the first year: full care ${en.euro(config.villaDirect.renewFull)} a year or lean care ${en.euro(config.villaDirect.renewLean)} a year, or a clean handover. A fourth language costs ${en.euro(config.villaDirect.extraLanguage)}. Prices in euro; the studio is not VAT registered.
- Not included: ${VILLA_DIRECT.excluded.en.replace(/^Not included: /, '')}
- Other kinds of business (producers, local businesses), when the schedule allows: ${PACKAGES.map((p) => `${p.name.en} from ${en.euro(config.prices[p.key])} (${p.kind.en.toLowerCase()})`).join('; ')}.
- Timeline: first version within 10 working days of complete content; live within 30 days; handover at the house.
- Payment: half before work starts, half before launch.
- Guarantee: if the first design is not right, a second one is free; if that is not right either, the deposit is refunded.
- No cookies and no trackers on the studio's own site.

## Contact

- Email: ${config.email}${tel}
- Enquiry form: ${en.abs('contact')}
- Reply within one working day.
${Object.values(config.social).some(Boolean) ? `\n## Profiles\n\n${Object.entries(config.social).filter(([, v]) => v).map(([k, v]) => `- ${{ github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', facebook: 'Facebook', x: 'X' }[k]}: ${v}`).join('\n')}\n` : ''}
## Pages (English)

${[['home', 'Home'], ['services', 'Villa Direct: offer and prices'], ['work', 'Work and case studies'], ...AUDIENCES.map((a) => [a.key, en.pick(a.title)]), ['studio', 'About the studio'], ['contact', 'Contact']].filter(([k]) => ROUTES[k]).map(([k, l]) => link(en, k, l)).join('\n')}

## Stranice (hrvatski)

${[['home', 'Početna'], ['services', 'Villa Direct: ponuda i cijene'], ['work', 'Radovi'], ...AUDIENCES.map((a) => [a.key, hr.pick(a.title)]), ['studio', 'O studiju'], ['contact', 'Kontakt']].map(([k, l]) => link(hr, k, l)).join('\n')}

## Work

${PROJECTS.map((p) => `- [${p.name}](${en.abs(p.key)}): ${en.pick(p.type)}${p.concept ? ' (concept project)' : ' (client project)'}. ${en.pick(p.short)}`).join('\n')}

## FAQ

${FAQ.map((q) => `### ${q.q.en}\n\n${faqText(en, q.a.en)}`).join('\n\n')}
`);
}

// Parked US pages (playbook V2) send visitors to the matching page.
write('_redirects', `/us/vacation-rental-websites ${publicPathOf('forHolidayHomes')} 301
/us/vacation-rental-websites.html ${publicPathOf('forHolidayHomes')} 301
/us/local-business-websites ${publicPathOf('forLocal')} 301
/us/local-business-websites.html ${publicPathOf('forLocal')} 301
`);
function publicPathOf(k) { return '/' + publicPath(ROUTES[k].en, config.linkStyle); }

// security.txt (RFC 9116): where to report a security problem.
if (config.email) {
  const exp = new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 19) + 'Z';
  write('.well-known/security.txt', `Contact: mailto:${config.email}\nExpires: ${exp}\nPreferred-Languages: en, hr\nCanonical: ${config.siteUrl}.well-known/security.txt\n`);
}

// 6. Web app manifest.
write('assets/site.webmanifest', JSON.stringify({
  name: 'Matelion Studio',
  short_name: 'Matelion',
  start_url: '../index.html',
  display: 'browser',
  background_color: '#0B1F45',
  theme_color: '#0B1F45',
  icons: [
    { src: 'img/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'img/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
}, null, 2));

// 7. Security and caching headers for Netlify / Cloudflare Pages.
const scriptHash = createHash('sha256').update(HEAD_SCRIPT).digest('base64');
const formHost = config.web3formsKey ? ' https://api.web3forms.com' : '';
// Cloudflare Web Analytics beacon (script) and where it reports (connect).
const cfScript = config.cloudflareAnalytics ? ' https://static.cloudflareinsights.com' : '';
const cfConnect = config.cloudflareAnalytics ? ' https://cloudflareinsights.com' : '';
write('_headers', `/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${scriptHash}'${cfScript}; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'${formHost}${cfConnect}; form-action 'self'${formHost}; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Frame-Options: DENY
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
  X-Permitted-Cross-Domain-Policies: none

/assets/css/*
  Cache-Control: public, max-age=31536000, immutable

/assets/js/*
  Cache-Control: public, max-age=31536000, immutable

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=2592000
`);

// 7b. The same rules for Apache hosts (most Croatian shared hosting).
const csp = readFileSync(join(OUT, '_headers'), 'utf8').match(/Content-Security-Policy: (.*)/)[1];
write('.htaccess', `# Matelion Studio: security, speed and errors on Apache hosting.
Options -Indexes
ErrorDocument 404 /404.html
AddDefaultCharset UTF-8

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Always HTTPS, always without www.
  RewriteCond %{HTTPS} off [OR]
  RewriteCond %{HTTP_HOST} ^www\\. [NC]
  RewriteRule ^ ${config.siteUrl.replace(/\/$/, '')}%{REQUEST_URI} [L,R=301]
  # Hide dotfiles except .well-known.
  RewriteRule (^|/)\\.(?!well-known/) - [F]
</IfModule>

<IfModule mod_headers.c>
  Header always set Content-Security-Policy "${csp}"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
  Header always set X-Frame-Options "DENY"
  Header always set Cross-Origin-Opener-Policy "same-origin"
  Header always set Cross-Origin-Resource-Policy "same-origin"
  Header unset X-Powered-By
  <FilesMatch "\\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(css|js|woff2)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(avif|webp|png|jpg|svg|ico)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml application/javascript application/json application/xml image/svg+xml application/manifest+json
</IfModule>

<IfModule mod_mime.c>
  AddType image/avif .avif
  AddType image/webp .webp
  AddType font/woff2 .woff2
  AddType application/manifest+json .webmanifest
</IfModule>
`);

// 8. Report.
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); });
walk(OUT);
const htmlCount = files.filter((f) => f.endsWith('.html')).length;
const total = files.reduce((s, f) => s + statSync(f).size, 0);
console.log(`Built ${htmlCount} pages, ${files.length} files, ${kb(total)} KB in ./dist`);
console.log(`Home page (gzip): HTML ${kb(gz(rendered['index.html']))} KB, CSS ${kb(gz(css))} KB, JS ${kb(gz(js))} KB`);
if (config.draft) console.log('Draft mode: every page has noindex. Set draft: false in site.config.mjs on launch day.');
