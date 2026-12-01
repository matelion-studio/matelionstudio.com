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
    <p class="cta-band__text">${text || ctx.t('Send a few lines about your business. You get a reply within one working day, with the next steps and a fixed price.', 'Pošaljite nekoliko rečenica o svom poslu. Odgovor stiže u roku od jednog radnog dana, s idućim koracima i fiksnom cijenom.')}</p>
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

// Where "Book a free call" goes: the booking page if there is one, else the contact form.
export function callHref(ctx, hash = '') {
  return ctx.config.bookingUrl || ctx.url('contact', ctx.lang, hash);
}
export function callBtn(ctx, { variant = 'cyan', size = 'lg', hash = '' } = {}) {
  const ext = Boolean(ctx.config.bookingUrl);
  return btn({ href: callHref(ctx, hash), label: ctx.t('Book a free call', 'Dogovorite besplatan razgovor'), variant, size, external: ext });
}

// The three packages. Croatian: euro "from" prices. English: no price table, one
// "Projects start at" line (prices depend on where the client is, set after the call).
export function packagesGrid(ctx, { headingLevel = 3 } = {}) {
  if (ctx.lang === 'en') return pricingEn(ctx);
  const h = `h${headingLevel}`;
  return `<div class="packages">${PACKAGES.map((p) => `
  <article class="package${p.featured ? ' package--featured' : ''}">
    <div class="package__head">
      <${h} class="package__name">${ctx.pick(p.name)}</${h}>
      ${p.featured ? `<span class="tag tag--cyan">${ctx.t('Recommended', 'Preporuka')}</span>` : ''}
    </div>
    <p class="package__kind">${ctx.pick(p.kind)}</p>
    <p class="package__price"><span class="package__from">od</span> ${ctx.euro(ctx.config.prices[p.key])}</p>
    <p class="package__for">${ctx.pick(p.for)}</p>
    <ul class="ticks">${p.includes.map((i) => `<li>${icon('check', { size: 18 })}<span>${ctx.pick(i)}</span></li>`).join('')}</ul>
    <p class="package__time">${icon('clock', { size: 18 })}<span>${ctx.pick(p.time)}</span></p>
    ${btn({ href: ctx.url('contact', ctx.lang, 'package-' + p.key), label: 'Upit za paket ' + ctx.pick(p.name), variant: p.featured ? 'cyan' : 'outline' })}
  </article>`).join('')}
</div>`;
}

function pricingEn(ctx) {
  return `<div class="price-en">
  <p class="price-en__from">Projects start at <strong>$${ctx.number(ctx.config.prices.usdFrom)}</strong></p>
  <p class="price-en__text">After the first call you get three options with a fixed price in writing. The price does not change unless you add something new.</p>
  <ul class="ticks">${PACKAGES.map((p) => `<li>${icon('check', { size: 18 })}<span>${p.line.en}</span></li>`).join('')}</ul>
  ${callBtn(ctx)}
</div>`;
}

// Text under the packages (Croatian site): VAT, custom projects, founding offer.
export function pricingFoot(ctx) {
  const { config } = ctx;
  if (ctx.lang === 'en') return '';
  const spots = Number.isInteger(config.foundingSpotsLeft) && config.foundingSpotsLeft > 0
    ? `<p class="pricing__founding">Osnivačka ponuda: prvih pet klijenata dobiva nižu cijenu u zamjenu za recenziju i studiju slučaja. Slobodna mjesta: ${config.foundingSpotsLeft}.</p>` : '';
  return `<p>${vatNote(ctx)} Rezervacije s plaćanjem, webshop i web aplikacije dobivaju posebnu ponudu, najčešće od ${ctx.euro(config.prices.customFrom)}.</p>${spots}`;
}

// Monthly care plans. Croatian: full table with prices. English: one short line.
export function carePlans(ctx, { headingLevel = 2, id = 'care-title' } = {}) {
  const { config } = ctx;
  const h = `h${headingLevel}`;
  if (ctx.lang === 'en') {
    return `<div class="care-en">
  <${h} class="h3" id="${id}">Care plans</${h}>
  <p>After launch you can add a monthly care plan: monitoring, backups, small edits and a monthly report. It is optional and you can cancel anytime.</p>
</div>`;
  }
  return `<div class="care">
  <div class="section-head section-head--split">
    <${h} class="h2" id="${id}">Briga o stranici</${h}>
    <div class="section-head__aside"><p class="section-lead">Stranica je vaša i radi i bez mjesečnog paketa. Paket uzimate ako želite da o njoj netko brine umjesto vas.</p></div>
  </div>
  <div class="packages packages--care">${CARE.map((c) => `
    <article class="package package--care${c.featured ? ' package--featured' : ''}">
      <div class="package__head">
        <h3 class="package__name">${ctx.pick(c.name)}</h3>
        ${c.featured ? '<span class="tag tag--cyan">Preporuka</span>' : ''}
      </div>
      <p class="package__price">${ctx.euro(config.care[c.key])} <span class="package__from">mjesečno</span></p>
      <p class="package__for">${ctx.pick(c.includes)}</p>
    </article>`).join('')}
  </div>
  <p class="care__foot">Uz pakete Business i Premium prvi je mjesec paketa Rast bez naplate. Godišnje plaćanje stoji deset mjesečnih cijena. Otkazati možete bilo kada.</p>
</div>`;
}

// Add-ons (Croatian site only).
export function addonsTable(ctx) {
  if (ctx.lang === 'en') return '';
  return `<div class="table-wrap" role="region" aria-labelledby="addons-title" tabindex="0">
  <table class="typical__table">
    <thead><tr><th scope="col">Dodatak</th><th scope="col" class="num">Cijena</th></tr></thead>
    <tbody>${ADDONS.map((a) => `<tr><td>${ctx.pick(a.name)}</td><td class="num">${ctx.euro(ctx.config.addons[a.key])}</td></tr>`).join('')}</tbody>
  </table>
</div>`;
}

export function vatNote(ctx) {
  if (!ctx.config.vatNote) return '';
  return ctx.t('Prices are final: the business is not VAT-registered, so no VAT is added.', 'Cijene su konačne: obrt nije u sustavu PDV-a, pa se PDV ne obračunava.');
}

export const faqText = (ctx, s) => s.replace('{{CARE_BASIC}}', ctx.euro(ctx.config.care.basic));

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
