// Home page.
import { lion, processLion } from '../lib/lion.mjs';
import { icon, glyph, bracket } from '../lib/icons.mjs';
import { btn, more, availability, deviceShot } from '../lib/components.mjs';
import { ctaBand, projectCard, packagesGrid, pricingFoot, carePlans, callBtn } from '../lib/sections.mjs';
import { GUARANTEE } from '../data/offer.mjs';
import { projectByKey } from '../data/projects.mjs';
import { AUDIENCES } from '../data/audiences.mjs';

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

  const steps = [
    {
      n: 1, title: t('Talk', 'Razgovor'),
      text: t('A free 20-minute call about your business, your guests or customers, and what the site has to do.', 'Besplatan razgovor od 20 minuta o vašem poslu, gostima ili kupcima i o tome što stranica mora raditi.'),
      get: t('Three options with a fixed price, within two working days.', 'Tri opcije s fiksnom cijenom, u roku od dva radna dana.'),
    },
    {
      n: 2, title: t('Design', 'Dizajn'),
      text: t('I design the key pages with your real texts and photos, for phones and desktops. Nothing is built before you say yes.', 'Dizajniram ključne stranice s vašim pravim tekstovima i fotografijama, za mobitel i računalo. Ništa se ne programira prije vašeg „da”.'),
      get: ctx.pick(GUARANTEE),
      getLabel: t('Guarantee', 'Jamstvo'),
    },
    {
      n: 3, title: t('Build', 'Izrada'),
      text: t('Built in every language you need, then tested on real phones, tablets and desktops.', 'Izrađeno na svim jezicima koji vam trebaju, pa testirano na stvarnim mobitelima, tabletima i računalima.'),
      get: t('A private preview link to try everything before launch.', 'Privatnu poveznicu za probu svega prije objave.'),
    },
    {
      n: 4, title: t('Launch', 'Objava'),
      text: t('Domain, hosting and Google set up in your name, and the site goes live.', 'Domena, hosting i Google postavljaju se na vaše ime, a stranica ide uživo.'),
      get: t('The code, the logins and a short guide for everyday edits.', 'Kod, pristupne podatke i kratke upute za svakodnevne izmjene.'),
    },
  ];
  const stageNames = [t('Points', 'Točke'), t('Lines', 'Linije'), t('Facets', 'Plohe'), t('Live', 'Uživo')];


  const body = `
<section class="hero" data-hero aria-labelledby="hero-title">
  <canvas class="hero__field" data-facet-field aria-hidden="true"></canvas>
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <p class="hero__kicker">${t('Web studio in Pula, Croatia', 'Web studio iz Pule u Istri')}</p>
      <h1 class="hero__title" id="hero-title">
        ${bigBracket('l')}
        <span class="hero__title-text"><span class="line">${t('Websites', 'Web stranice')}</span> <span class="line">${t('built to lead.', 'koje vode.')}</span></span>
        ${bigBracket('r')}
      </h1>
      <p class="hero__lead">${t('Fast websites in the languages your guests and customers speak, for vacation rentals, producers and local businesses. Designed and built in Pula, at a fixed price.', `Brze web stranice na jezicima vaših gostiju i kupaca, za kuće za odmor, proizvođače i lokalne tvrtke u Istri. Dizajnirane i izrađene u Puli, po fiksnoj cijeni od ${ctx.euro(config.prices.start)}.`)}</p>
      <div class="hero__actions">
        ${ctx.lang === 'en' ? callBtn(ctx) : btn({ href: ctx.url('contact'), label: 'Pokrenite projekt', variant: 'cyan', size: 'lg' })}
        ${btn({ href: ctx.url('work'), label: t('See the work', 'Pogledajte radove'), variant: 'ghost', size: 'lg' })}
      </div>
      <div class="hero__meta">
        ${availability(ctx)}
        <p class="hero__reply">${icon('clock', { size: 18 })}${ctx.pick(config.replyTime)}</p>
      </div>
    </div>
    <div class="hero__art" data-lion-stage>
      ${lion({ variant: 'reversed', animate: true, label: t('The Matelion lion, a low-poly lion head in blue and cyan', 'Matelionov lav, glava lava od plavih i cijan ploha') })}
    </div>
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
          <div><dt>${t('Languages', 'Jezici')}</dt><dd>${t('English, Croatian', 'engleski, hrvatski')}</dd></div>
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

<section class="section audiences" aria-labelledby="aud-title">
  <div class="wrap">
    <div class="section-head">
      <h2 class="h2" id="aud-title">${t('For the people who keep Istria running', 'Za ljude koji pokreću Istru')}</h2>
      <p class="section-lead">${t('Most of my work is for three kinds of business. If yours is something else, the same principles apply.', 'Najviše radim za tri vrste djelatnosti. Ako se bavite nečim drugim, vrijede ista načela.')}</p>
    </div>
    <div class="audiences__grid">
      ${AUDIENCES.map((a) => `
      <article class="audience">
        ${glyph(a.glyph, { size: 56 })}
        <p class="audience__who">${ctx.pick(a.who)}</p>
        <h3 class="audience__promise">${ctx.pick(a.promise)}</h3>
        <p class="audience__text">${ctx.pick(a.text)}</p>
        <ul class="ticks ticks--small">${a.ticks.map((x) => `<li>${icon('check', { size: 16 })}<span>${ctx.pick(x)}</span></li>`).join('')}</ul>
        ${more(ctx.url(a.key), ctx.pick(a.link))}
      </article>`).join('')}
    </div>

    <div class="lang-demo" data-lang-demo>
      <div class="lang-demo__copy">
        <h3 class="lang-demo__title">${t('Every guest, in their own language', 'Svaki gost na svom jeziku')}</h3>
        <p>${t('A multilingual site is more than translated words. Dates, prices and currency follow each language’s own rules. Try it:', 'Višejezična stranica nije samo preveden tekst. Datumi, cijene i valuta prate pravila svakog jezika. Isprobajte:')}</p>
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

<section class="section section--ink process" aria-labelledby="process-title" data-process>
  <div class="wrap process__grid">
    <div class="process__visual" aria-hidden="true">
      <div class="process__sticky">
        ${processLion({ stage: 4, className: 'plion--big' })}
        <ol class="stage-bar">${stageNames.map((s, i) => `<li data-stage-dot="${i + 1}">${s}</li>`).join('')}</ol>
      </div>
    </div>
    <div class="process__content">
      <h2 class="h2" id="process-title">${t('Built facet by facet', 'Plohu po plohu')}</h2>
      <p class="section-lead">${t('The lion on this page is made of fourteen facets. Your website is built the same way: one deliberate piece at a time, with your approval at every step.', 'Lav na ovoj stranici sastavljen je od četrnaest ploha. Vaša stranica nastaje na isti način: dio po dio, uz vaše odobrenje u svakom koraku.')}</p>
      <ol class="steps">
        ${steps.map((s) => `
        <li class="step" data-step="${s.n}">
          <div class="step__mini" aria-hidden="true">${processLion({ stage: s.n, className: 'plion--mini' })}</div>
          <div class="step__body">
            <h3 class="step__title"><span class="step__num">${s.n}</span>${s.title}</h3>
            <p>${s.text}</p>
            <p class="step__get"><span>${s.getLabel || t('You get', 'Dobivate')}</span> ${s.get}</p>
          </div>
        </li>`).join('')}
      </ol>
      <p class="process__note">${t('You see the first version 7 days after I receive your texts and photos. Most sites launch within two weeks.', 'Prva verzija stiže 7 dana nakon što dobijem tekstove i fotografije. Većina stranica objavljena je za dva tjedna.')}</p>
    </div>
  </div>
</section>

<section class="section measure" aria-labelledby="measure-title" data-measure>
  <div class="wrap measure__grid">
    <div class="measure__copy">
      <h2 class="h2" id="measure-title">${t('Measured on this page', 'Izmjereno na ovoj stranici')}</h2>
      <p class="section-lead">${t('Your browser took these measurements a moment ago. Every site I build is checked the same way before launch: speed, accessibility, every screen size and every language.', 'Ova mjerenja maloprije je napravio vaš preglednik. Svaka stranica koju izradim provjerava se na isti način prije objave: brzina, pristupačnost, sve veličine ekrana i svi jezici.')}</p>
      <p class="measure__compare">${t('For comparison, the median home page on mobile weighs 2.56 MB.', 'Za usporedbu, medijan početne stranice na mobitelu teži 2,56 MB.')} <a href="https://almanac.httparchive.org/en/2025/page-weight" target="_blank" rel="noopener">HTTP Archive Web Almanac 2025</a></p>
    </div>
    <dl class="readout">
      <div class="readout__item"><dt>${t('Page loaded in', 'Stranica učitana za')}</dt><dd data-metric="load">${t('about 1 s', 'oko 1 s')}</dd></div>
      <div class="readout__item"><dt>${t('Data transferred', 'Preneseno podataka')}</dt><dd data-metric="weight">${'{{HOME_WEIGHT}}'}</dd></div>
      <div class="readout__item"><dt>${t('Files requested', 'Zatraženih datoteka')}</dt><dd data-metric="requests">${'{{HOME_REQUESTS}}'}</dd></div>
      <div class="readout__item"><dt>${t('Cookies set', 'Postavljenih kolačića')}</dt><dd data-metric="cookies">0</dd></div>
    </dl>
  </div>
</section>

<section class="section section--mist pricing" aria-labelledby="pricing-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="pricing-title">${t('Fixed price, agreed in writing', 'Jasni paketi, fiksne cijene')}</h2>
      <div class="section-head__aside">
        <p class="section-lead">${t('Pick a starting point. After the first call you get one fixed price in writing, and it does not change.', 'Odaberite polazište. Nakon prvog razgovora dobivate jednu fiksnu cijenu u pisanom obliku i ona se ne mijenja.')}</p>
      </div>
    </div>
    ${packagesGrid(ctx)}
    <div class="pricing__foot">
      ${pricingFoot(ctx)}
      ${more(ctx.url('services'), t('What each package includes', 'Usporedite pakete i tipične projekte'))}
    </div>
  </div>
</section>

<section class="section care-home" aria-labelledby="care-title">
  <div class="wrap">${carePlans(ctx)}</div>
</section>
${ctx.lang === 'en' ? `<section class="section why" aria-labelledby="why-title">
  <div class="wrap why__grid">
    <div class="care-en">
      <h2 class="h3" id="why-title">Accessibility</h2>
      <p>Every site is built and tested against WCAG 2.2 AA: contrast, keyboard use and screen readers.</p>
    </div>
    <div class="care-en">
      <h2 class="h3">Why a studio in Croatia?</h2>
      <p>You talk directly to the developer who builds your site. I am online during US mornings, the price is fixed before work starts, and the code and logins are yours.</p>
    </div>
  </div>
</section>` : ''}

<section class="section founder" aria-labelledby="founder-title">
  <div class="wrap founder__grid">
    ${founderFigure(ctx)}
    <div class="founder__copy">
      <h2 class="h2" id="founder-title">${config.phone ? t('Directly with the developer, from the first call to launch.', 'Izravno s developerom, od prvog poziva do objave.') : t('Directly with the developer, from the first message to launch.', 'Izravno s developerom, od prve poruke do objave.')}</h2>
      <p class="founder__lead">${t(`I’m ${config.founder}, a front-end developer from Pula with a degree in Business Informatics. Matelion is my studio: you talk to the person who designs and builds your site, from the first call to the day it goes live.`, `Ja sam ${config.founder}, front-end developer iz Pule s diplomom iz poslovne informatike. Matelion je moj studio: razgovarate s osobom koja dizajnira i izrađuje vašu stranicu, od prvog razgovora do dana objave.`)}</p>
      ${more(ctx.url('studio'), t('More about the studio', 'Više o studiju'))}
    </div>
  </div>
</section>

${ctaBand(ctx)}`;

  return {
    title: t('Web design in Pula, Istria | Matelion Studio', 'Izrada web stranica u Puli i Istri | Matelion Studio'),
    description: t('Fast, multilingual websites for holiday homes, producers and local businesses in Croatia and abroad. Designed and built in Pula, with fixed prices.', 'Brze, višejezične web stranice za kuće za odmor, proizvođače i lokalne tvrtke u Hrvatskoj i inozemstvu. Dizajn i izrada u Puli, uz fiksne cijene.'),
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
