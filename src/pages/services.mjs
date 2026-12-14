// Services and prices.
import { icon } from '../lib/icons.mjs';
import { pageHero, packagesGrid, pricingFoot, carePlans, addonsTable, faqList, faqText, ctaBand, priceNumber, currency, upfrontServices } from '../lib/sections.mjs';
import { PACKAGES, INCLUDED, EXAMPLES, FAQ, UPFRONT } from '../data/offer.mjs';
const examplePrice = (ctx, e) => {
  const c = ctx.config;
  const n = ctx.lang === 'en' ? c.usd[e.pkg] + e.addons.reduce((s, a) => s + c.addonsUsd[a], 0) : c.prices[e.pkg] + e.addons.reduce((s, a) => s + c.addons[a], 0);
  return ctx.lang === 'en' ? '$' + ctx.number(n) : ctx.euro(n);
};
import { AUDIENCES } from '../data/audiences.mjs';
import { more } from '../lib/components.mjs';

export default function services(ctx) {
  const { t, config } = ctx;
  const list = [
    { icon: 'website', title: t('Websites', 'Web stranice'), text: t('Business websites designed around your customers and built for speed, from one to eight pages.', 'Poslovne stranice dizajnirane oko vaših kupaca i izrađene za brzinu, od jedne do osam stranica.') },
    { icon: 'globe', title: t('Multilingual sites', 'Višejezične stranice'), text: t('Croatian, English, German, Italian and more, with proper date and price formats and a switch that remembers each visitor’s choice.', 'Hrvatski, engleski, njemački, talijanski i drugi jezici, s ispravnim formatom datuma i cijena te prekidačem koji pamti odabir svakog posjetitelja.') },
    { icon: 'calendar', title: t('Booking and order systems', 'Rezervacije i narudžbe'), text: t('Availability calendars with seasonal prices and minimum stays, or order forms that add up the total. Requests arrive by email, with no platform fees.', 'Kalendari dostupnosti sa sezonskim cijenama i minimalnim boravkom ili obrasci za narudžbu koji sami zbrajaju iznos. Upiti stižu e-poštom, bez provizije platformi.') },
    { icon: 'search', title: t('Search and Google', 'Tražilice i Google'), text: t('Titles, descriptions, sitemaps, structured data and help with your Google Business Profile, so people nearby can find you.', 'Naslovi, opisi, sitemap, strukturirani podaci i pomoć oko Google profila tvrtke, kako bi vas ljudi u blizini mogli pronaći.') },
    { icon: 'pen', title: t('Copywriting and translation', 'Tekstovi i prijevodi'), text: t('Clear texts in English and Croatian, written for the people who will read them. More languages on request.', 'Jasni tekstovi na hrvatskom i engleskom, pisani za ljude koji će ih čitati. Ostali jezici na upit.') },
    { icon: 'code', title: t('Web apps', 'Web aplikacije'), text: t('Dashboards, booking tools and internal apps built with Vue, for when a website is not enough.', 'Nadzorne ploče, alati za rezervacije i interne aplikacije izrađene u Vueu, kad web stranica nije dovoljna.') },
  ];

  const body = `
${pageHero(ctx, {
    title: t('Services and prices', 'Usluge i cijene'),
    lead: t('Everything a small business website needs, from one studio, with the price on the table before any work starts.', 'Sve što treba web stranici malog poduzeća, iz jednog studija, s cijenom na stolu prije početka rada.'),
  })}

<section class="section" aria-labelledby="what-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="what-title">${t('What I do', 'Što radim')}</h2></div>
    <ul class="service-list">
      ${list.map((s) => `<li class="service"><span class="service__icon">${icon(s.icon, { size: 26 })}</span><div><h3 class="service__title">${s.title}</h3><p>${s.text}</p></div></li>`).join('')}
    </ul>
    <div class="for-links">
      <h3 class="for-links__title">${t('By kind of business', 'Prema djelatnosti')}</h3>
      <ul>${AUDIENCES.map((a) => `<li>${more(ctx.url(a.key), ctx.pick(a.link))}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section section--mist pricing" aria-labelledby="pricing-title" id="packages">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="pricing-title">${t('Packages', 'Paketi')}</h2>
      <div class="section-head__aside"><p class="section-lead">${t('Three packages with a fixed scope. The price for your project is agreed in writing after the first call.', 'Početne cijene za najčešće projekte. Nakon prvog razgovora dobivate jednu fiksnu cijenu u pisanom obliku.')}</p></div>
    </div>
    ${packagesGrid(ctx)}
    <div class="pricing__foot">${pricingFoot(ctx)}</div>
  </div>
</section>${upfrontServices(ctx)}<section class="section" aria-labelledby="care-title" id="care">
  <div class="wrap">${carePlans(ctx)}</div>
</section>

<section class="section" aria-labelledby="typical-title">
  <div class="wrap typical">
    <div class="typical__copy">
      <h2 class="h2" id="typical-title">${t('Typical projects', 'Tipični projekti')}</h2>
      <p class="section-lead">${t('Not sure where you fit? These are the projects I am asked about most, and where they usually start.', 'Niste sigurni gdje ste? Ovo su projekti o kojima me najčešće pitaju i gdje obično počinju.')}</p>
    </div>
    <div class="table-wrap" role="region" aria-labelledby="typical-title" tabindex="0">
      <table class="typical__table">
        <thead><tr><th scope="col">${t('Project', 'Projekt')}</th><th scope="col">${t('Package', 'Paket')}</th><th scope="col" class="num">${t('Starting price', 'Početna cijena')}</th></tr></thead>
        <tbody>
          ${EXAMPLES.map((e) => { const pk = PACKAGES.find((x) => x.key === e.pkg); const pkName = ctx.pick(pk.name) + (e.addons.length ? t(' and an extra language', ' i dodatni jezik') : ''); return `<tr><td>${ctx.pick(e.what)}</td><td>${pkName}</td><td class="num">${examplePrice(ctx, e)}</td></tr>`; }).join('')}
        </tbody>
      </table>
    </div>
    <div class="typical__copy"><h2 class="h2" id="addons-title">${t('Add-ons', 'Dodaci')}</h2><p class="section-lead">${t('Anything that does not fit in a package, at a listed price.', 'Ono što ne stane u paket, po cijeni iz cjenika.')}</p></div>${addonsTable(ctx)}
  </div>
</section>

<section class="section section--ink included" aria-labelledby="included-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="included-title">${t('In every project, whatever the size', 'U svakom projektu, bez obzira na veličinu')}</h2></div>
    <ul class="included__list">
      ${INCLUDED.map((x) => `<li>${icon(x.icon, { size: 24 })}<span>${ctx.pick(x)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="faq-title">
  <div class="wrap faq-layout">
    <div class="faq-layout__head">
      <h2 class="h2" id="faq-title">${t('Questions', 'Pitanja')}</h2>
      <p class="section-lead">${t('Something else on your mind? Ask in the contact form, there are no silly questions about websites.', 'Zanima vas nešto drugo? Pitajte kroz obrazac za kontakt, o web stranicama nema glupih pitanja.')}</p>
    </div>
    ${faqList(ctx)}
  </div>
</section>

${ctaBand(ctx)}`;

  return {
    title: t('Website design services and prices | Matelion Studio', 'Cijene izrade web stranica i usluge | Matelion Studio'),
    description: t(`Websites from $${ctx.number(config.usd.start)}: multilingual sites, booking calendars, order forms, SEO and copywriting, at a fixed price agreed in writing.`, `Web stranice od ${ctx.euro(config.prices.start)}: višejezične stranice, kalendari rezervacija, narudžbe, SEO i tekstovi, uz fiksne cijene.`),
    body,
    bodyClass: 'page-services',
    jsonld: [
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: ctx.pick(f.q), acceptedAnswer: { '@type': 'Answer', text: faqText(ctx, ctx.pick(f.a)) } })),
      },
      ...([{
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: t('Website packages', 'Paketi web stranica'),
        itemListElement: PACKAGES.map((p) => ({
          '@type': 'Offer',
          name: ctx.pick(p.name),
          description: ctx.pick(p.for),
          priceSpecification: { '@type': 'PriceSpecification', minPrice: priceNumber(ctx, p.key), priceCurrency: currency(ctx) },
          seller: { '@id': config.siteUrl + '#studio' },
        })),
      }]),
      ...(ctx.lang === 'en' ? [{
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: '$0 upfront',
        itemListElement: UPFRONT.cards.map((p) => ({
          '@type': 'Offer',
          name: `${p.name}, $0 upfront`,
          description: p.for,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: config.usdMonthly[p.key],
            priceCurrency: 'USD',
            unitText: 'month',
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
            billingDuration: { '@type': 'QuantitativeValue', minValue: 12, unitCode: 'MON' },
          },
          seller: { '@id': config.siteUrl + '#studio' },
        })),
      }] : []),
    ],
  };
}
