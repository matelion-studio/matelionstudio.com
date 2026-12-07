// Sections used on more than one page.
import { icon, bracket } from './icons.mjs';
import { lion } from './lion.mjs';
import { btn, more, deviceShot, conceptTag, emailCopy, esc } from './components.mjs';
import { PACKAGES, CARE, ADDONS, FAQ } from '../data/offer.mjs';

// Closing call to action (Ink band that flows into the footer).
export function ctaBand(ctx, { title, text } = {}) {
  return `<section class="cta-band" aria-labelledby="cta-title">
  <div class="cta-band__inner wrap">
    <h2 class="cta-band__title" id="cta-title">${title || ctx.t('Have a project in mind?', 'Imate projekt na umu?')}</h2>
    <p class="cta-band__text">${text || ctx.t('Send a few lines about your business. You get a written reply within one working day, with a few questions and the next steps.', 'Pošaljite nekoliko rečenica o svom poslu. Pisani odgovor stiže u roku od jednog radnog dana, s nekoliko pitanja i idućim koracima.')}</p>
    <div class="cta-band__actions">
      ${ctx.lang === 'en' ? callBtn(ctx) : btn({ href: ctx.url('contact'), label: 'Pokrenite projekt', variant: 'cyan', size: 'lg' })}
      ${ctx.config.email ? `<div class="cta-band__mail"><span class="cta-band__or">${ctx.t('or write to', 'ili pišite na')}</span>${emailCopy(ctx, { className: 'email-copy--ink' })}</div>` : ''}
    </div>
  </div>
</section>`;
}

// Project card used on the home and work pages.
export function projectCard(ctx, p, { size = 'small', headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return `<article class="project-card project-card--${size}">
  <div class="project-card__media panel panel--${p.panel}">${deviceShot(ctx, p, { size: size === 'large' ? 'card' : 'small' })}</div>
  <div class="project-card__body">
    <p class="project-card__type">${ctx.pick(p.type)} ${conceptTag(ctx, p)}</p>
    <${h} class="project-card__title"><a class="stretched" href="${ctx.url(p.key)}">${esc(p.name)}</a></${h}>
    <p class="project-card__text">${ctx.pick(p.short)}</p>
    <span class="more more--static" aria-hidden="true"><span>${p.concept ? ctx.t('See the concept', 'Pogledajte koncept') : ctx.t('Read the case study', 'Pročitajte studiju slučaja')}</span>${bracket('right')}</span>
  </div>
</article>`;
}

// Where "Send an enquiry" goes: the booking page if there is one, else the contact form.
export function callHref(ctx, hash = '') {
  return ctx.config.bookingUrl || ctx.url('contact', ctx.lang, hash);
}
export function callBtn(ctx, { variant = 'cyan', size = 'lg', hash = '' } = {}) {
  const ext = Boolean(ctx.config.bookingUrl);
  return btn({ href: callHref(ctx, hash), label: ctx.t('Send an enquiry', 'Pošaljite upit'), variant, size, external: ext });
}

// Prices in the page's currency: euro on the Croatian site, US dollars on the English one.
const usd = (ctx, n) => '$' + ctx.number(n);
export const pkgPrice = (ctx, key) => (ctx.lang === 'en' ? usd(ctx, ctx.config.usd[key]) : ctx.euro(ctx.config.prices[key]));
export const carePrice = (ctx, key) => (ctx.lang === 'en' ? usd(ctx, ctx.config.careUsd[key]) : ctx.euro(ctx.config.care[key]));
export const addonPrice = (ctx, key) => (ctx.lang === 'en' ? usd(ctx, ctx.config.addonsUsd[key]) : ctx.euro(ctx.config.addons[key]));
export const priceNumber = (ctx, key) => (ctx.lang === 'en' ? ctx.config.usd[key] : ctx.config.prices[key]);
export const currency = (ctx) => (ctx.lang === 'en' ? 'USD' : 'EUR');

// The three packages with "from" prices, in the page's currency.
export function packagesGrid(ctx, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return `<div class="packages">${PACKAGES.map((p) => `
  <article class="package${p.featured ? ' package--featured' : ''}">
    <div class="package__head">
      <${h} class="package__name">${ctx.pick(p.name)}</${h}>
      ${p.featured ? `<span class="tag tag--cyan">${ctx.t('Recommended', 'Preporuka')}</span>` : ''}
    </div>
    <p class="package__kind">${ctx.pick(p.kind)}</p>
    <p class="package__price"><span class="package__from">${ctx.t('from', 'od')}</span> ${pkgPrice(ctx, p.key)}</p>
    <p class="package__for">${ctx.pick(p.for)}</p>
    <ul class="ticks">${p.includes.map((i) => `<li>${icon('check', { size: 18 })}<span>${ctx.pick(i)}</span></li>`).join('')}</ul>
    <p class="package__time">${icon('clock', { size: 18 })}<span>${ctx.pick(p.time)}</span></p>
    ${btn({ href: ctx.url('contact', ctx.lang, 'package-' + p.key), label: ctx.t('Ask about ' + ctx.pick(p.name), 'Upit za paket ' + ctx.pick(p.name)), variant: p.featured ? 'cyan' : 'outline' })}
  </article>`).join('')}
</div>`;
}

// Text under the packages: VAT, custom projects, founding offer (Croatian site).
export function pricingFoot(ctx) {
  const { config } = ctx;
  const spots = ctx.lang === 'hr' && Number.isInteger(config.foundingSpotsLeft) && config.foundingSpotsLeft > 0
    ? `<p class="pricing__founding">Osnivačka ponuda: prvih pet klijenata dobiva nižu cijenu u zamjenu za recenziju i studiju slučaja. Slobodna mjesta: ${config.foundingSpotsLeft}.</p>` : '';
  return `<p>${vatNote(ctx)} ${ctx.t(`Bookings with payment, web shops and web apps get a custom quote, usually from ${pkgPrice(ctx, 'customFrom')}.`, `Rezervacije s plaćanjem, webshop i web aplikacije dobivaju posebnu ponudu, najčešće od ${pkgPrice(ctx, 'customFrom')}.`)}</p>${spots}`;
}

// Monthly care plans with prices in the page's currency.
export function carePlans(ctx, { headingLevel = 2, id = 'care-title' } = {}) {
  const h = `h${headingLevel}`;
  const t = ctx.t;
  return `<div class="care">
  <div class="section-head section-head--split">
    <${h} class="h2" id="${id}">${t('Website care', 'Briga o stranici')}</${h}>
    <div class="section-head__aside"><p class="section-lead">${t('The site is yours and works without a monthly plan. Take one if you want someone to look after it for you.', 'Stranica je vaša i radi i bez mjesečnog paketa. Paket uzimate ako želite da o njoj netko brine umjesto vas.')}</p></div>
  </div>
  <div class="packages packages--care">${CARE.map((c) => `
    <article class="package package--care${c.featured ? ' package--featured' : ''}">
      <div class="package__head">
        <h3 class="package__name">${ctx.pick(c.name)}</h3>
        ${c.featured ? `<span class="tag tag--cyan">${t('Recommended', 'Preporuka')}</span>` : ''}
      </div>
      <p class="package__price">${carePrice(ctx, c.key)} <span class="package__from">${t('a month', 'mjesečno')}</span></p>
      <p class="package__for">${ctx.pick(c.includes)}</p>
    </article>`).join('')}
  </div>
  <p class="care__foot">${t('With Business and Premium, the first month of Growth is free. Paying yearly costs ten monthly prices. Cancel anytime.', 'Uz pakete Business i Premium prvi je mjesec paketa Rast bez naplate. Godišnje plaćanje stoji deset mjesečnih cijena. Otkazati možete bilo kada.')}</p>
</div>`;
}

// Add-ons with prices in the page's currency.
export function addonsTable(ctx) {
  return `<div class="table-wrap" role="region" aria-labelledby="addons-title" tabindex="0">
  <table class="typical__table">
    <thead><tr><th scope="col">${ctx.t('Add-on', 'Dodatak')}</th><th scope="col" class="num">${ctx.t('Price', 'Cijena')}</th></tr></thead>
    <tbody>${ADDONS.map((a) => `<tr><td>${ctx.pick(a.name)}</td><td class="num">${addonPrice(ctx, a.key)}</td></tr>`).join('')}</tbody>
  </table>
</div>`;
}

export function vatNote(ctx) {
  if (!ctx.config.vatNote) return '';
  return ctx.t('Prices are final: the business is not VAT-registered, so no VAT is added.', 'Cijene su konačne: obrt nije u sustavu PDV-a, pa se PDV ne obračunava.');
}

export const faqText = (ctx, s) => s.replace('{{CARE_BASIC}}', carePrice(ctx, 'basic'));

// FAQ as native disclosure widgets (work without JavaScript).
export function faqList(ctx, items = FAQ) {
  return `<div class="faq">${items.map((f, n) => `
  <details class="faq__item"${n === 0 ? ' open' : ''}>
    <summary class="faq__q"><span>${ctx.pick(f.q)}</span><span class="faq__icon" aria-hidden="true"></span></summary>
    <div class="faq__a"><p>${faqText(ctx, ctx.pick(f.a))}</p></div>
  </details>`).join('')}
</div>`;
}

// Page hero for inner pages (Ink), with an optional small lion.
export function pageHero(ctx, { title, lead = '', kicker = '', extra = '', lionMark = true, className = '' }) {
  return `<section class="page-hero ${className}">
  <div class="page-hero__inner wrap">
    <div class="page-hero__copy">
      ${kicker ? `<p class="page-hero__kicker">${kicker}</p>` : ''}
      <h1 class="page-hero__title">${title}</h1>
      ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
      ${extra}
    </div>
    ${lionMark ? `<div class="page-hero__mark">${lion({ variant: 'reversed' })}</div>` : ''}
  </div>
</section>`;
}

export { more };
