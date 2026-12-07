// Page shell: <head>, header, footer and the language tip.
import { ROUTES } from './i18n.mjs';
import { logo } from './lion.mjs';
import { icon, arena } from './icons.mjs';
import { esc, emailCopy, availability, legalLine } from './components.mjs';
import { PROJECTS } from '../data/projects.mjs';
import { AUDIENCES } from '../data/audiences.mjs';
import { US_PAGES } from '../data/us-pages.mjs';
import { siteGraph } from './seo.mjs';

export const HEAD_SCRIPT = "document.documentElement.classList.add('js')";


const NAV = [
  { key: 'work', en: 'Work', hr: 'Radovi', match: ['work', ...PROJECTS.map((p) => p.key)] },
  { key: 'services', en: 'Services', hr: 'Usluge', match: ['services', ...AUDIENCES.map((a) => a.key), ...US_PAGES.map((p) => p.key)] },
  { key: 'studio', en: 'Studio', hr: 'Studio', match: ['studio'] },
  { key: 'contact', en: 'Contact', hr: 'Kontakt', match: ['contact'] },
];

function head(ctx, { title, description, ogImage, jsonld = [] }) {
  const { config, lang, page } = ctx;
  const other = lang === 'en' ? 'hr' : 'en';
  const isNotFound = page === 'notFound';
  const alt = isNotFound ? '' : `
<link rel="canonical" href="${ctx.abs(page)}">${ROUTES[page].en && ROUTES[page].hr ? `
<link rel="alternate" hreflang="en" href="${ctx.abs(page, 'en')}">
<link rel="alternate" hreflang="hr" href="${ctx.abs(page, 'hr')}">
<link rel="alternate" hreflang="x-default" href="${ctx.abs(page, 'en')}">` : ''}`;
  const robots = config.draft || isNotFound ? '\n<meta name="robots" content="noindex, nofollow">' : '';
  const og = ogImage || `og-${lang}.png`;
  const ld = [siteGraph(ctx, { title, description, jsonld }), ...jsonld].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="Matelion Studio">${config.verification?.bing && ctx.page === 'home' ? `\n<meta name="msvalidate.01" content="${esc(config.verification.bing)}">` : ''}
<meta name="format-detection" content="telephone=no">${robots}${alt}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Matelion Studio">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${isNotFound ? config.siteUrl : ctx.abs(page)}">
<meta property="og:image" content="${ctx.absAsset('img/' + og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${ctx.t('Matelion Studio: the blue lion logo and the line Websites built to lead', 'Matelion Studio: logo plavog lava i rečenica Web stranice koje vode')}">
<meta property="og:locale" content="${lang === 'hr' ? 'hr_HR' : 'en_GB'}">
<meta property="og:locale:alternate" content="${other === 'hr' ? 'hr_HR' : 'en_GB'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B1F45">
<link rel="icon" href="${ctx.asset('favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${ctx.asset('img/apple-touch-icon.png')}">
<link rel="manifest" href="${ctx.asset('site.webmanifest')}">
<link rel="preload" href="${ctx.asset('fonts/sora-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ctx.asset('css/style.css')}">
<script>${HEAD_SCRIPT}</script>
<script src="${ctx.asset('js/main.js')}" defer></script>
${ld}
</head>`;
}

function langSwitch(ctx, { className = '' } = {}) {
  const { lang, page } = ctx;
  const target = page === 'notFound' ? 'home' : page;
  const item = (l, label, name) => l === lang
    ? `<span class="lang-switch__item" aria-current="true" title="${name}">${label}</span>`
    : `<a class="lang-switch__item" href="${ctx.url(target, l)}" hreflang="${l}" lang="${l}" title="${name}" aria-label="${name}" data-lang-link="${l}">${label}</a>`;
  return `<div class="lang-switch ${className}" role="group" aria-label="${ctx.t('Language', 'Jezik')}">${item('en', 'EN', 'English')}${item('hr', 'HR', 'Hrvatski')}</div>`;
}

function header(ctx) {
  const { page } = ctx;
  const links = NAV.map((n) => {
    const current = n.match.includes(page);
    return `<li><a class="nav-link" href="${ctx.url(n.key)}"${current ? ' aria-current="page"' : ''}>${ctx.t(n.en, n.hr)}</a></li>`;
  }).join('');
  return `<header class="site-header" data-header>
  <div class="site-header__inner wrap">
    <a class="brand" href="${ctx.url('home')}" aria-label="${ctx.t('Matelion Studio, home page', 'Matelion Studio, početna stranica')}">${logo({ variant: 'reversed', size: 38 })}</a>
    <nav class="site-nav" id="site-nav" aria-label="${ctx.t('Main', 'Glavna navigacija')}" data-nav>
      <ul class="nav-list">${links}</ul>
      <div class="nav-panel-extra">
        ${langSwitch(ctx, { className: 'lang-switch--panel' })}
        ${availability(ctx)}
        ${emailCopy(ctx)}
      </div>
    </nav>
    <div class="site-header__actions">
      ${langSwitch(ctx, { className: 'lang-switch--bar' })}
      <a class="btn btn--cyan btn--sm header-cta" href="${ctx.url('contact')}"><span>${ctx.t('Start a project', 'Pokrenite projekt')}</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-btn>
        <span class="menu-btn__open">${icon('menu', { size: 22 })}</span><span class="menu-btn__close">${icon('close', { size: 22 })}</span>
        <span class="sr-only" data-label-open="${ctx.t('Open menu', 'Otvori izbornik')}" data-label-close="${ctx.t('Close menu', 'Zatvori izbornik')}">${ctx.t('Open menu', 'Otvori izbornik')}</span>
      </button>
    </div>
  </div>
</header>`;
}

function footer(ctx) {
  const { config } = ctx;
  const year = new Date().getFullYear();
  const nav = [...NAV.map((n) => ({ key: n.key, label: ctx.t(n.en, n.hr) })), { key: 'privacy', label: ctx.t('Privacy', 'Privatnost') }];
  const social = Object.entries(config.social).filter(([, v]) => v)
    .map(([k, v]) => `<li><a href="${v}" target="_blank" rel="me noopener">${{ github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', facebook: 'Facebook', x: 'X' }[k]}</a></li>`).join('');
  const phone = config.phone ? `<li><a href="tel:${config.phone.replace(/\s+/g, '')}">${config.phone}</a></li>` : '';
  const wa = config.whatsapp ? `<li><a href="https://wa.me/${config.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>` : '';
  const vb = config.viber ? `<li><a href="viber://chat?number=${encodeURIComponent(config.viber)}">Viber</a></li>` : '';
  const forLinks = AUDIENCES.map((a) => `<li><a href="${ctx.url(a.key)}">${ctx.pick(a.footer || a.who)}</a></li>`).join('')
    + (ctx.lang === 'en' ? `<li><a href="${ctx.url('usHosts')}">US vacation rental hosts</a></li><li><a href="${ctx.url('usLocal')}">US local businesses</a></li>` : '');
  return `<footer class="site-footer">
  <div class="site-footer__arena">${arena()}</div>
  <div class="site-footer__main wrap">
    <div class="site-footer__brand">
      <a class="brand" href="${ctx.url('home')}" aria-label="${ctx.t('Matelion Studio, home page', 'Matelion Studio, početna stranica')}">${logo({ variant: 'reversed', size: 44 })}</a>
      <p class="site-footer__line">${ctx.t('Websites built to lead. Designed and built in Pula, Croatia.', 'Web stranice koje vode. Dizajnirane i izrađene u Puli.')}</p>
      ${availability(ctx)}
    </div>
    <nav class="site-footer__col" aria-label="${ctx.t('Footer', 'Podnožje')}">
      <h2 class="site-footer__title">${ctx.t('Studio', 'Studio')}</h2>
      <ul>${nav.map((n) => `<li><a href="${ctx.url(n.key)}">${n.label}</a></li>`).join('')}</ul>
    </nav>
    <nav class="site-footer__col" aria-label="${ctx.t('Websites for', 'Web stranice za')}">
      <h2 class="site-footer__title">${ctx.t('Websites for', 'Web stranice za')}</h2>
      <ul>${forLinks}</ul>
    </nav>
    <div class="site-footer__col">
      <h2 class="site-footer__title">${ctx.t('Contact', 'Kontakt')}</h2>
      <ul>
        <li>${emailCopy(ctx, { className: 'email-copy--footer' })}</li>
        ${phone}${wa}${vb}
        <li>${ctx.pick(config.city)}</li>
        ${social}
      </ul>
    </div>
  </div>
  <div class="wrap"><div class="site-footer__legal">
    <p>© ${year} ${legalLine(ctx)}</p>
    <p>${config.cloudflareAnalytics ? ctx.t('This site sets no cookies. It counts visits anonymously, without tracking you.', 'Ova stranica ne postavlja kolačiće. Posjete broji anonimno, bez praćenja pojedinaca.') : ctx.t('This site sets no cookies and uses no trackers.', 'Ova stranica ne postavlja kolačiće i ne koristi alate za praćenje.')} <a href="${ctx.url('privacy')}">${ctx.t('Privacy', 'Privatnost')}</a></p>
  </div></div>
</footer>`;
}

function langTip(ctx) {
  const { lang, page } = ctx;
  if (page === 'notFound') return '';
  const to0 = lang === 'en' ? 'hr' : 'en';
  if (!ROUTES[page][to0]) return '';
  const to = lang === 'en' ? 'hr' : 'en';
  const text = to === 'hr'
    ? `<p lang="hr">Čitate hrvatski? <a href="${ctx.url(page, 'hr')}" hreflang="hr" data-lang-link="hr">Otvorite hrvatsku verziju</a></p>`
    : `<p lang="en">Prefer English? <a href="${ctx.url(page, 'en')}" hreflang="en" data-lang-link="en">Open the English version</a></p>`;
  const close = to === 'hr' ? 'Zatvori' : 'Close';
  return `<aside class="lang-tip" data-lang-tip data-suggest="${to}" hidden>${text}<button class="lang-tip__close" type="button" data-lang-tip-close aria-label="${close}">${icon('close', { size: 18 })}</button></aside>`;
}

export function renderPage(ctx, { title, description, body, bodyClass = '', ogImage, jsonld }) {
  return `${head(ctx, { title, description, ogImage, jsonld })}
<body class="${bodyClass}">
<!--email_off-->
<a class="skip-link" href="#main">${ctx.t('Skip to content', 'Preskoči na sadržaj')}</a>
${header(ctx)}
<main id="main">
${body}
</main>
${footer(ctx)}
${langTip(ctx)}
<!--email_on-->
</body>
</html>
`;
}

export { langSwitch };
