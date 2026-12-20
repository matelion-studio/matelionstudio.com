// Sections used on more than one page.
import { icon, bracket } from './icons.mjs';
import { lion } from './lion.mjs';
import { btn, more, deviceShot, conceptTag, emailCopy, esc } from './components.mjs';
import { PACKAGES, FAQ, VILLA_DIRECT, CARE_YEAR } from '../data/offer.mjs';

// Closing call to action (Ink band that flows into the footer).
export function ctaBand(ctx, { title, text } = {}) {
  return `<section class="cta-band" aria-labelledby="cta-title">
  <div class="cta-band__inner wrap">
    <h2 class="cta-band__title" id="cta-title">${title || ctx.t('Do you run a holiday home around Pula?', 'Vodite kuću za odmor oko Pule?')}</h2>
    <p class="cta-band__text">${text || ctx.t('Send the name of your house or a link to its listing. I reply within one working day, and if it makes sense, I make an example of your own site, free and private.', 'Pošaljite ime kuće ili poveznicu na oglas. Odgovaram u roku od jednog radnog dana, a ako ima smisla, napravim primjer vaše stranice, besplatno i privatno.')}</p>
    <div class="cta-band__actions">
      ${ctx.lang === 'en' ? callBtn(ctx) : btn({ href: ctx.url('contact'), label: 'Pošaljite upit', variant: 'cyan', size: 'lg' })}
      ${ctx.config.email ? `<div class="cta-band__mail"><span class="cta-band__or">${ctx.t('or write to', 'ili pišite na')}</span>${emailCopy(ctx, { className: 'email-copy--ink' })}</div>` : ''}
    </div>
  </div>
</section>`;
}

// Closing call to action for other kinds of business (producers, local businesses, concepts).
export function ctaBandOther(ctx, { title } = {}) {
  return ctaBand(ctx, {
    title: title || ctx.t('Have a project in mind?', 'Imate projekt na umu?'),
    text: ctx.t('Send a few lines about your business. You get a written reply within one working day, with a few questions and the next steps.', 'Pošaljite nekoliko rečenica o svom poslu. Pisani odgovor stiže u roku od jednog radnog dana, s nekoliko pitanja i idućim koracima.'),
  });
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

// Prices: euro in both languages.
export const pkgPrice = (ctx, key) => ctx.euro(ctx.config.prices[key]);
export const currency = () => 'EUR';

// The pilot price shows while places are left and the deadline has not passed.
// The date is checked at build time, so rebuild after 30 April 2027.
export function pilotActive(config, today = new Date()) {
  const v = config.villaDirect;
  if (!v || !Number.isInteger(v.pilotSpotsLeft) || v.pilotSpotsLeft < 1) return false;
  return today.toISOString().slice(0, 10) <= v.pilotUntil;
}
export function pilotDate(ctx) {
  const [y, m, d] = ctx.config.villaDirect.pilotUntil.split('-').map(Number);
  return ctx.lang === 'hr' ? `${d}. ${m}. ${y}.` : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(Date.UTC(y, m - 1, d)));
}
// The price a house pays today: the pilot price while it runs, else the list price.
export const villaPriceNumber = (config) => (pilotActive(config) ? config.villaDirect.pilot : config.villaDirect.list);
export const villaPrice = (ctx) => ctx.euro(villaPriceNumber(ctx.config));

// One sentence with the pilot rule, or '' when the pilot has ended.
export function pilotRule(ctx) {
  if (!pilotActive(ctx.config)) return '';
  const v = ctx.config.villaDirect;
  return ctx.t(
    `Pilot price ${ctx.euro(v.pilot)} for deposits paid by ${pilotDate(ctx)}, for at most ${v.pilotSpots} houses. Places left: ${v.pilotSpotsLeft}.`,
    `Pilot cijena ${ctx.euro(v.pilot)} za predujmove uplaćene do ${pilotDate(ctx)}, za najviše ${v.pilotSpots} kuća. Slobodnih mjesta: ${v.pilotSpotsLeft}.`,
  );
}

// The Villa Direct card (Ink), with the first year of care beside it.
export function villaOffer(ctx, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  const t = ctx.t;
  const v = ctx.config.villaDirect;
  const pilot = pilotActive(ctx.config);
  return `<div class="offer">
  <article class="package package--featured" id="villa-direct">
    <div class="package__head">
      <${h} class="package__name">${VILLA_DIRECT.name}</${h}>
      ${pilot ? `<span class="tag tag--cyan">${t('Pilot', 'Pilot')}</span>` : ''}
    </div>
    <p class="package__kind">${ctx.pick(VILLA_DIRECT.kind)}</p>
    <p class="package__price">${villaPrice(ctx)}${pilot ? ` <span class="package__was"><span class="sr-only">${t('instead of', 'umjesto')} </span>${ctx.euro(v.list)}</span>` : ''}</p>
    ${pilot ? `<p class="package__rule">${t(`For deposits paid by <strong>${pilotDate(ctx)}</strong>, at most ${v.pilotSpots} houses. Places left: <strong>${v.pilotSpotsLeft}</strong>. The offer and the invoice show ${ctx.euro(v.list)} and the pilot reduction.`, `Za predujmove uplaćene do <strong>${pilotDate(ctx)}</strong>, najviše ${v.pilotSpots} kuća. Slobodnih mjesta: <strong>${v.pilotSpotsLeft}</strong>. Na ponudi i računu piše ${ctx.euro(v.list)} i popust za pilot.`)}</p>` : ''}
    <p class="package__for">${ctx.pick(VILLA_DIRECT.for)}</p>
    <ul class="ticks">${VILLA_DIRECT.includes.map((i) => `<li>${icon('check', { size: 18 })}<span>${ctx.pick(i)}</span></li>`).join('')}</ul>
    <p class="package__time">${icon('clock', { size: 18 })}<span>${t('First version in 10 working days, live within 30', 'Prva verzija za 10 radnih dana, objava unutar 30')}</span></p>
    ${btn({ href: ctx.url('contact', ctx.lang, 'package-villa'), label: t('Ask for an example of your house', 'Zatražite primjer svoje kuće'), variant: 'cyan' })}
  </article>
  ${careYear(ctx)}
</div>`;
}

// The first year of care, and what it costs after that.
export function careYear(ctx) {
  const t = ctx.t;
  const v = ctx.config.villaDirect;
  return `<div class="care-year">
    <h3 class="care-year__title">${t('The first year of care, included', 'Prva godina brige, uključena')}</h3>
    <dl class="care-year__list">${CARE_YEAR.map((c) => `<div><dt>${ctx.pick(c.when)}</dt><dd>${ctx.pick(c.what)}</dd></div>`).join('')}</dl>
    <p class="care-year__renew">${t(`After the first year you choose: full care at ${ctx.euro(v.renewFull)} a year, lean care at ${ctx.euro(v.renewLean)} a year (the site keeps running, one price update a year, faults fixed), or a clean handover of every account.`, `Nakon prve godine birate: punu brigu za ${ctx.euro(v.renewFull)} godišnje, osnovnu brigu za ${ctx.euro(v.renewLean)} godišnje (stranica radi, jedno ažuriranje cijena godišnje, kvarovi se popravljaju) ili urednu predaju svih računa.`)}</p>
  </div>`;
}

// Text under the offer: what is not included, the fourth language, payment, VAT.
export function pricingFoot(ctx) {
  const v = ctx.config.villaDirect;
  return `<p>${ctx.pick(VILLA_DIRECT.excluded)} ${ctx.t(`A fourth language is ${ctx.euro(v.extraLanguage)}.`, `Četvrti jezik stoji ${ctx.euro(v.extraLanguage)}.`)}</p>
<p>${ctx.t('Half before work starts, half before launch.', 'Pola prije početka rada, pola prije objave.')} ${vatNote(ctx)}</p>`;
}

// Two starting points for other kinds of business (producers, local businesses).
export function packagesGrid(ctx, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return `<div class="packages packages--two">${PACKAGES.map((p) => `
  <article class="package">
    <div class="package__head"><${h} class="package__name">${ctx.pick(p.name)}</${h}></div>
    <p class="package__kind">${ctx.pick(p.kind)}</p>
    <p class="package__price"><span class="package__from">${ctx.t('from', 'od')}</span> ${pkgPrice(ctx, p.key)}</p>
    <p class="package__for">${ctx.pick(p.for)}</p>
    <ul class="ticks">${p.includes.map((i) => `<li>${icon('check', { size: 18 })}<span>${ctx.pick(i)}</span></li>`).join('')}</ul>
    ${btn({ href: ctx.url('contact', ctx.lang, 'package-' + p.key), label: ctx.t('Ask about ' + ctx.pick(p.name), 'Upit za paket ' + ctx.pick(p.name)), variant: 'outline' })}
  </article>`).join('')}
</div>`;
}

export function vatNote(ctx) {
  if (!ctx.config.vatNote) return '';
  return ctx.t('Prices are final: the business is not VAT-registered, so no VAT is added.', 'Cijene su konačne: obrt nije u sustavu PDV-a, pa se PDV ne obračunava.');
}

export const faqText = (ctx, s) => {
  const v = ctx.config.villaDirect;
  const rule = pilotRule(ctx);
  return s
    .replace('{{PILOT_RULE}}', rule ? ' ' + rule : '')
    .replace('{{LIST}}', ctx.euro(v.list))
    .replace('{{RENEW_FULL}}', ctx.euro(v.renewFull))
    .replace('{{RENEW_LEAN}}', ctx.euro(v.renewLean))
    .replace('{{LANG}}', ctx.euro(v.extraLanguage));
};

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
