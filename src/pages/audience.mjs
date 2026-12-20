// Landing page for one kind of business (see src/data/audiences.mjs).
import { btn } from '../lib/components.mjs';
import { pageHero, projectCard, packagesGrid, pricingFoot, villaOffer, villaPriceNumber, vatNote, callBtn, faqList, ctaBand, ctaBandOther, pkgPrice } from '../lib/sections.mjs';
import { audienceByKey } from '../data/audiences.mjs';
import { projectByKey } from '../data/projects.mjs';
import { PACKAGES, VILLA_DIRECT } from '../data/offer.mjs';

export default function audiencePage(key) {
  return (ctx) => {
    const { t, pick, config } = ctx;
    const a = audienceByKey[key];
    const p = projectByKey[a.project];
    const villa = a.package === 'villa';
    const pkg = villa ? null : PACKAGES.find((x) => x.key === a.package);
    const faq = a.faq;
    const note = (ctx.pick(a.packageNote) || '').replace(/\{\{(\w+)\}\}/g, (_, k) => pkgPrice(ctx, k));

    const body = `
${pageHero(ctx, {
      kicker: pick(a.who),
      title: pick(a.title),
      lead: pick(a.lead),
      extra: `<div class="page-hero__actions">
        ${villa ? btn({ href: ctx.url('contact', ctx.lang, 'package-villa'), label: t('Ask for an example of your house', 'Zatražite primjer svoje kuće'), variant: 'cyan', size: 'lg' }) : callBtn(ctx, { hash: 'package-' + a.package })}
        ${btn({ href: '#prices', label: t('Pricing', 'Pogledajte cijene'), variant: 'ghost', size: 'lg' })}
      </div>`,
    })}

<section class="section" aria-labelledby="get-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="get-title">${t('What you get', 'Što dobivate')}</h2></div>
    <ul class="features">
      ${a.features.map((f) => { const [h, x] = pick(f); return `<li class="feature"><h3 class="feature__title">${h}</h3><p>${x}</p></li>`; }).join('')}
    </ul>
  </div>
</section>

${a.commission ? `<section class="section section--ink commission" aria-labelledby="comm-title">
  <div class="wrap commission__inner">
    <h2 class="h2" id="comm-title">${t('The commission sum, with your own numbers', 'Izračun provizije, s vašim brojkama')}</h2>
    <p class="section-lead">${t('Booking.com takes 15% of each booking, plus 25% VAT on that commission: 18.75% in all. Airbnb’s host-only fee is 15.5% for most hosts in the EU. So every €1,000 of bookings that comes to you directly keeps about €170 with you.', 'Booking uzme 15 % od svake rezervacije, a na tu proviziju plaćate i 25 % PDV-a: ukupno 18,75 %. Airbnbova naknada samo za domaćina većini domaćina u EU iznosi 15,5 %. Zato na svakih 1.000 € rezervacija koje dođu izravno vama ostaje oko 170 €.')}</p>
    <p>${t(`The site does not replace the platforms, and I don’t promise bookings. To pay back ${ctx.euro(villaPriceNumber(config))}, about ${ctx.euro(Math.round(villaPriceNumber(config) / 0.17 / 100) * 100)} of bookings has to come to you directly instead of through a platform. At the visit we work it out with your own numbers.`, `Stranica ne zamjenjuje platforme i ne obećavam rezervacije. Da bi se vratilo ${ctx.euro(villaPriceNumber(config))}, izravno vama umjesto preko platforme treba doći oko ${ctx.euro(Math.round(villaPriceNumber(config) / 0.17 / 100) * 100)} rezervacija. Na posjetu to izračunamo s vašim brojkama.`)}</p>
  </div>
</section>` : ''}

<section class="section section--mist" aria-labelledby="example-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="example-title">${t('An example', 'Primjer')}</h2>
      <div class="section-head__aside"><p class="section-lead">${p.concept
        ? t('A concept project, labelled as one: it shows what this kind of site can look like.', 'Konceptni projekt, označen kao koncept: pokazuje kako ovakva stranica može izgledati.')
        : t('A site built for a real client, with its measured speed and accessibility.', 'Stranica izrađena za stvarnog klijenta, s izmjerenom brzinom i pristupačnošću.')}</p></div>
    </div>
    ${projectCard(ctx, p, { size: 'large' })}
  </div>
</section>

<section class="section pricing" aria-labelledby="prices-title" id="prices">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="prices-title">${t('Fixed price, agreed in writing', 'Cijena')}</h2>
      ${note ? `<div class="section-head__aside"><p class="section-lead">${note}</p></div>` : ''}
    </div>
    ${villa ? villaOffer(ctx) : packagesGrid(ctx)}
    <div class="pricing__foot">${villa ? pricingFoot(ctx) : `<p>${vatNote(ctx)}</p>`}</div>
  </div>
</section>

<section class="section section--mist" aria-labelledby="afaq-title">
  <div class="wrap faq-layout">
    <div class="faq-layout__head"><h2 class="h2" id="afaq-title">${t('Questions', 'Pitanja')}</h2></div>
    ${faqList(ctx, faq)}
  </div>
</section>

${villa ? ctaBand(ctx) : ctaBandOther(ctx)}`;

    return {
      title: `${pick(a.title)} | Matelion Studio`,
      description: pick(a.description),
      body,
      bodyClass: `page-audience audience-${a.key}`,
      jsonld: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: pick(a.title),
          description: pick(a.description),
          serviceType: t('Website design and development', 'Izrada web stranica'),
          areaServed: villa ? ['Pula', 'Medulin', 'Fažana', 'Vodnjan', 'Ližnjan', 'Marčana'].map((name) => ({ '@type': 'City', name })) : [{ '@type': 'AdministrativeArea', name: 'Istria' }, { '@type': 'City', name: 'Pula' }],
          provider: { '@type': 'ProfessionalService', '@id': config.siteUrl + '#studio', name: 'Matelion Studio', url: config.siteUrl },
          offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(villa ? villaPriceNumber(config) : config.prices[pkg.key]), description: villa ? VILLA_DIRECT.name : pick(pkg.name) },
          inLanguage: ctx.lang,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: pick(f.q), acceptedAnswer: { '@type': 'Answer', text: pick(f.a) } })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Matelion Studio', item: ctx.abs('home') },
            { '@type': 'ListItem', position: 2, name: t('Services', 'Usluge'), item: ctx.abs('services') },
            { '@type': 'ListItem', position: 3, name: pick(a.title), item: ctx.abs(key) },
          ],
        },
      ],
    };
  };
}
