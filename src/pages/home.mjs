// Home page.
import { lion } from '../lib/lion.mjs';
import { icon, glyph, bracket } from '../lib/icons.mjs';
import { btn, more, availability, deviceShot } from '../lib/components.mjs';
import { ctaBand, projectCard, villaOffer, pricingFoot, pilotActive } from '../lib/sections.mjs';
import { STEPS } from '../data/offer.mjs';
import { projectByKey } from '../data/projects.mjs';

// Server-rendered first state of the language demo (the script takes over on click).
const DEMO = {
  en: { locale: 'en-GB', title: 'Sea-view apartment', meta: '4 guests, 2 bedrooms', nights: '7 nights', total: 'Total', cta: 'Check availability' },
  hr: { locale: 'hr-HR', title: 'Apartman s pogledom na more', meta: '4 gosta, 2 spavaće sobe', nights: '7 noćenja', total: 'Ukupno', cta: 'Provjerite dostupnost' },
  de: { locale: 'de-DE', title: 'Apartment mit Meerblick', meta: '4 Gäste, 2 Schlafzimmer', nights: '7 Nächte', total: 'Gesamt', cta: 'Verfügbarkeit prüfen' },
  it: { locale: 'it-IT', title: 'Appartamento con vista mare', meta: '4 ospiti, 2 camere da letto', nights: '7 notti', total: 'Totale', cta: 'Verifica disponibilità' },
};
function demoState(l) {
  const d = DEMO[l];
  const range = new Intl.DateTimeFormat(d.locale, { day: 'numeric', month: 'long', year: 'numeric' })
    .formatRange(new Date(2027, 5, 14), new Date(2027, 5, 21));
  const price = new Intl.NumberFormat(d.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(595);
  return { ...d, range, price };
}

const bigBracket = (side) => `<svg class="hero__bracket hero__bracket--${side}" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><polyline points="${side === 'l' ? '18,1 3,50 18,99' : '2,1 17,50 2,99'}" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`;

export default function home(ctx) {
  const { t, config } = ctx;
  const demo = demoState(ctx.lang);
  const villa = projectByKey.villa;

  const v = config.villaDirect;
  const whyMe = [
    [t('Someone local, at your house', 'Netko lokalni, u vašoj kući'), t('I live and work in Pula. The example, the offer and the handover all happen at your house, with you.', 'Živim i radim u Puli. Primjer, ponudu i predaju donosim u vašu kuću, s vama.')],
    [t('Your own house first, then the money', 'Prvo vaša kuća, onda novac'), t('Before you pay anything, you see an example of your own site, made from your public listing.', 'Prije nego što išta platite, vidite primjer svoje stranice, napravljen prema vašem javnom oglasu.')],
    [t('A fixed price and a date, in writing', 'Fiksna cijena i datum, pisano'), t('First version within 10 working days of complete content, live within 30 days. Half before work starts, half before launch.', 'Prva verzija u 10 radnih dana od kompletnog sadržaja, objava unutar 30 dana. Pola prije početka rada, pola prije objave.')],
    [t('The first season with you', 'Prva sezona uz vas'), t('Prices before the season, a calendar check and the counted inquiries every month from May to October, and a season report in October.', 'Cijene prije sezone, provjera kalendara i izbrojeni upiti svaki mjesec od svibnja do listopada te izvještaj o sezoni u listopadu.')],
    [t('Fast on every phone', 'Brzo na svakom mobitelu'), t(`The Villa Istra Kamenjak home page weighs 233 KB; the median home page on mobile weighs 2.56 MB (<a href="https://almanac.httparchive.org/en/2025/page-weight" target="_blank" rel="noopener">HTTP Archive 2025</a>). It loads quickly even on holiday Wi-Fi.`, `Početna Ville Istra Kamenjak teži 233 KB, a prosječna početna stranica na mobitelu 2,56 MB (<a href="https://almanac.httparchive.org/en/2025/page-weight" target="_blank" rel="noopener">HTTP Archive 2025</a>). Učitava se brzo i na Wi-Fiju u apartmanu.`)],
    [t('Everything in your name', 'Sve glasi na vas'), t('Domain, hosting account and code are yours from the start. After the first year you choose care or a clean handover.', 'Domena, račun za hosting i kod su vaši od početka. Nakon prve godine birate brigu ili urednu predaju.')],
  ];

  const body = `
<section class="hero" data-hero aria-labelledby="hero-title">
  <canvas class="hero__field" data-facet-field aria-hidden="true"></canvas>
  <div class="hero__inner hero__inner--work wrap">
    <div class="hero__copy">
      <p class="hero__kicker">${t('Websites for holiday homes around Pula', 'Web stranice za kuće za odmor oko Pule')}</p>
      <h1 class="hero__title" id="hero-title">
        ${bigBracket('l')}
        <span class="hero__title-text"><span class="line">${t('Your holiday home’s', 'Vlastita stranica')}</span> <span class="line">${t('own website.', 'vaše kuće za odmor.')}</span></span>
        ${bigBracket('r')}
      </h1>
      <p class="hero__lead">${t('I show you an example of your own house first. Then I build its site in Croatian, English and German on your own domain, and look after it through the first season.', 'Prvo vam pokažem primjer stranice vaše kuće. Zatim je izradim na hrvatskom, engleskom i njemačkom, na vašoj domeni, i brinem o njoj kroz prvu sezonu.')} ${pilotActive(config) ? t(`Pilot price ${ctx.euro(v.pilot)} for the first ${v.pilotSpots} houses.`, `Pilot cijena ${ctx.euro(v.pilot)} za prvih ${v.pilotSpots} kuća.`) : t(`${ctx.euro(v.list)}, with the first year of care.`, `${ctx.euro(v.list)}, s prvom godinom brige.`)}</p>
      <div class="hero__actions">
        ${btn({ href: ctx.url('contact', ctx.lang, 'package-villa'), label: t('Ask for an example of your house', 'Zatražite primjer svoje kuće'), variant: 'cyan', size: 'lg' })}
        ${btn({ href: ctx.url('services'), label: t('See the offer', 'Pogledajte ponudu'), variant: 'ghost', size: 'lg' })}
      </div>
      <div class="hero__meta">
        ${availability(ctx)}
        <p class="hero__reply">${icon('clock', { size: 18 })}${ctx.pick(config.replyTime)}</p>
      </div>
    </div>
    <a class="hero__art hero__art--work" href="${ctx.url('villa')}" aria-label="${t('Villa Istra Kamenjak, a website built for a real client: read the case study', 'Villa Istra Kamenjak, stranica izrađena za stvarnog klijenta: pročitajte studiju slučaja')}">
      ${deviceShot(ctx, villa, { size: 'hero' })}
      <span class="hero__art-caption">${t('Villa Istra Kamenjak · built for a real client', 'Villa Istra Kamenjak · izrađeno za stvarnog klijenta')}</span>
    </a>
  </div>
</section>

<section class="section section--mist work-home" aria-labelledby="work-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="work-title">${t('Selected work', 'Odabrani radovi')}</h2>
      <div class="section-head__aside">
        <p class="section-lead">${t('Recent builds, each one measured and tested. Concept projects are marked as concepts.', 'Nedavni projekti, svaki izmjeren i testiran. Konceptni projekti označeni su kao koncepti.')}</p>
        ${more(ctx.url('work'), t('All work', 'Svi radovi'))}
      </div>
    </div>
    <article class="feature-project">
      <div class="feature-project__media panel panel--royal">
        ${deviceShot(ctx, villa, { size: 'card' })}
      </div>
      <div class="feature-project__body">
        <p class="project-card__type">${ctx.pick(villa.type)}</p>
        <h3 class="feature-project__title"><a class="stretched" href="${ctx.url('villa')}">${villa.name}</a></h3>
        <p class="feature-project__text">${ctx.pick(villa.short)}</p>
        <dl class="facts">
          <div><dt>${t('Languages', 'Jezici')}</dt><dd>${t('English, German', 'engleski, njemački')}</dd></div>
          <div><dt>${t('Accessibility', 'Pristupačnost')}</dt><dd>100 / 100</dd></div>
          <div><dt>${t('Home page', 'Početna')}</dt><dd>233 KB</dd></div>
        </dl>
        <span class="more more--static" aria-hidden="true"><span>${t('Read the case study', 'Pročitajte studiju slučaja')}</span>${bracket('right')}</span>
      </div>
    </article>
    <div class="project-pair">
      ${projectCard(ctx, projectByKey.crvenica)}
      ${projectCard(ctx, projectByKey.barber)}
    </div>
  </div>
</section>

<section class="section section--ink process process--compact" aria-labelledby="process-title">
  <div class="wrap">
    <div class="process__content">
      <h2 class="h2" id="process-title">${t('How your house gets its site', 'Kako vaša kuća dobiva stranicu')}</h2>
      <p class="section-lead">${t('An example first, then a visit, then one offer. Nothing is paid before you have seen your own house on screen.', 'Prvo primjer, pa posjet, pa jedna ponuda. Ništa se ne plaća prije nego što vidite svoju kuću na ekranu.')}</p>
      <ol class="steps">
        ${STEPS.map((s, n) => `
        <li class="step">
          <div class="step__body">
            <h3 class="step__title"><span class="step__num">${n + 1}</span>${ctx.pick(s.title)}</h3>
            <p>${ctx.pick(s.text)}</p>
            <p class="step__get"><span>${t('You get', 'Dobivate')}</span> ${ctx.pick(s.get)}</p>
          </div>
        </li>`).join('')}
      </ol>
      <p class="process__note">${t('Design guarantee: if the first design isn’t right for you, I make a second one at no charge. If neither fits, you get your deposit back.', 'Jamstvo za dizajn: ako vam prvi dizajn ne odgovara, radim drugi bez naplate. Ako ne odgovara ni drugi, vraćam predujam.')}</p>
    </div>
  </div>
</section>

<section class="section why-me" aria-labelledby="why-me-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="why-me-title">${t('What you get with me', 'Što dobivate kod mene')}</h2>
      <div class="section-head__aside"><p class="section-lead">${t('With every house, with no small print.', 'Uz svaku kuću, bez sitnih slova.')}</p></div>
    </div>
    <ul class="features">
      ${whyMe.map(([h, x]) => `<li class="feature"><h3 class="feature__title">${h}</h3><p>${x}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--mist pricing" aria-labelledby="pricing-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="pricing-title">${t('One offer, one fixed price', 'Jedna ponuda, jedna fiksna cijena')}</h2>
      <div class="section-head__aside">
        <p class="section-lead">${t('Villa Direct is everything a holiday home needs to be found and asked directly, with the first year of care included.', 'Villa Direct je sve što kući za odmor treba da je gosti pronađu i pitaju izravno, s uključenom prvom godinom brige.')}</p>
      </div>
    </div>
    ${villaOffer(ctx)}
    <div class="pricing__foot">
      ${pricingFoot(ctx)}
      ${more(ctx.url('services'), t('The full offer and questions', 'Cijela ponuda i pitanja'))}
      ${more(ctx.url('services', ctx.lang, 'other'), t('A producer or a local business? See other kinds of business', 'Proizvođač ili lokalna tvrtka? Druge djelatnosti'))}
    </div>
  </div>
</section>

<section class="section founder" aria-labelledby="founder-title">
  <div class="wrap founder__grid founder__grid--solo">
    <div class="founder__copy">
      <h2 class="h2" id="founder-title">${t('One person, from the first message to launch.', 'Jedna osoba, od prve poruke do objave.')}</h2>
      <p class="founder__lead">${t(`Matelion is a one-developer studio in Pula. I design and build every site myself, come to the house for the visit and the handover, and answer on the channel you choose: WhatsApp or email.`, `Matelion je studio jednog developera iz Pule. Svaku stranicu dizajniram i izrađujem sam, dolazim u kuću na posjet i predaju, a odgovaram na kanalu koji vi odaberete: WhatsAppu ili e-pošti.`)}</p>
      ${more(ctx.url('studio'), t('More about the studio', 'Više o studiju'))}
    </div>
  </div>
</section>

<section class="section section--mist audiences" aria-labelledby="lang-title">
  <div class="wrap">
    <div class="lang-demo" data-lang-demo>
      <div class="lang-demo__copy">
        <h2 class="lang-demo__title h3" id="lang-title">${t('Every guest, in their own language', 'Svaki gost na svom jeziku')}</h2>
        <p>${t('Croatian, English and German come with every site. More than translated words: dates, prices and currency follow each language’s own rules. Try it:', 'Hrvatski, engleski i njemački dolaze uz svaku stranicu. Nije to samo preveden tekst: datumi, cijene i valuta prate pravila svakog jezika. Isprobajte:')}</p>
        <div class="chips" role="group" aria-label="${t('Language of the example', 'Jezik primjera')}">
          ${['hr', 'en', 'de', 'it'].map((l) => `<button class="chip" type="button" data-demo-lang="${l}" aria-pressed="${l === ctx.lang}">${{ hr: 'Hrvatski', en: 'English', de: 'Deutsch', it: 'Italiano' }[l]}</button>`).join('')}
        </div>
      </div>
      <div class="demo-card" lang="${ctx.lang}" data-demo-card aria-live="polite">
        <div class="demo-card__img" aria-hidden="true">
          <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice"><rect width="320" height="150" fill="#1C86D8"/><polygon points="0,150 0,96 70,64 128,108 186,74 320,118 320,150" fill="#1746B5"/><polygon points="70,64 128,108 96,150 0,150 0,96" fill="#0B1F45"/><circle cx="244" cy="42" r="18" fill="#22C4E6"/><polygon points="0,132 320,124 320,150 0,150" fill="#22C4E6" opacity=".55"/></svg>
        </div>
        <div class="demo-card__body">
          <p class="demo-card__title" data-demo="title">${demo.title}</p>
          <p class="demo-card__meta" data-demo="meta">${demo.meta}</p>
          <div class="demo-card__row"><span data-demo="range">${demo.range}</span><span data-demo="nights">${demo.nights}</span></div>
          <div class="demo-card__row demo-card__row--total"><span data-demo="total">${demo.total}</span><strong data-demo="price">${demo.price}</strong></div>
          <span class="demo-card__btn" data-demo="cta">${demo.cta}</span>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBand(ctx)}`;

  return {
    title: t('Websites for holiday homes around Pula | Matelion Studio', 'Web stranice za kuće za odmor oko Pule | Matelion Studio'),
    description: t('Your holiday home’s own website in Croatian, English and German, on your own domain, looked after through the first season. A web developer from Pula who shows you an example of your house first.', 'Vlastita stranica vaše kuće za odmor na hrvatskom, engleskom i njemačkom, na vašoj domeni, uz brigu kroz prvu sezonu. Web developer iz Pule koji vam prvo pokaže primjer vaše kuće.'),
    body,
    bodyClass: 'page-home',
  };
}

export function founderFigure(ctx, { large = false, hideWithoutPhoto = false } = {}) {
  const photo = ctx.config.founderPhoto;
  if (!photo && hideWithoutPhoto) return '';
  if (photo) {
    return `<figure class="founder__photo${large ? ' founder__photo--large' : ''}"><img src="${ctx.asset(photo)}" width="800" height="1000" alt="${ctx.config.founder}" loading="lazy" decoding="async"></figure>`;
  }
  return `<figure class="founder__photo founder__photo--mark${large ? ' founder__photo--large' : ''}" aria-hidden="true">${lion({ variant: 'color' })}</figure>`;
}
