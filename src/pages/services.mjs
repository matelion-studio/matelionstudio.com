// Services and prices: Villa Direct, the one product (playbook V2).
import { icon } from '../lib/icons.mjs';
import { pageHero, villaOffer, pricingFoot, packagesGrid, faqList, faqText, ctaBand, villaPriceNumber, vatNote } from '../lib/sections.mjs';
import { INCLUDED, FAQ, STEPS, VILLA_DIRECT } from '../data/offer.mjs';
import { audienceByKey } from '../data/audiences.mjs';
import { more } from '../lib/components.mjs';

export default function services(ctx) {
  const { t, config } = ctx;
  const holiday = audienceByKey.forHolidayHomes;
  const others = ['forProducers', 'forLocal'].map((k) => audienceByKey[k]).filter(Boolean);

  const body = `
${pageHero(ctx, {
    kicker: t('Holiday homes and villas around Pula', 'Kuće za odmor i vile oko Pule'),
    title: t('Villa Direct: your house’s own website', 'Villa Direct: vlastita stranica vaše kuće'),
    lead: t('A site in Croatian, English and German on your own domain, with prices, calendar, a QR guest guide and your Google profile, looked after through the first season. You see an example of your own house before you pay anything.', 'Stranica na hrvatskom, engleskom i njemačkom na vašoj domeni, s cijenama, kalendarom, vodičem za goste s QR kodom i Google profilom, uz brigu kroz prvu sezonu. Primjer svoje kuće vidite prije nego što išta platite.'),
  })}

<section class="section section--mist pricing" aria-labelledby="pricing-title" id="packages">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="pricing-title">${t('One offer, one fixed price', 'Jedna ponuda, jedna fiksna cijena')}</h2>
      <div class="section-head__aside"><p class="section-lead">${t('Everything a holiday home needs to be found and asked directly, and someone local who looks after it.', 'Sve što kući za odmor treba da je gosti pronađu i pitaju izravno, i netko lokalni tko o tome brine.')}</p></div>
    </div>
    ${villaOffer(ctx)}
    <div class="pricing__foot">${pricingFoot(ctx)}${more(ctx.url('forHolidayHomes'), ctx.pick(holiday.link))}</div>
  </div>
</section>

<section class="section section--ink process process--compact" aria-labelledby="process-title">
  <div class="wrap">
    <div class="process__content">
      <h2 class="h2" id="process-title">${t('How a house gets its site', 'Kako kuća dobiva stranicu')}</h2>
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
    </div>
  </div>
</section>

<section class="section included" aria-labelledby="included-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="included-title">${t('In every site', 'U svakoj stranici')}</h2></div>
    <ul class="included__list">
      ${INCLUDED.map((x) => `<li>${icon(x.icon, { size: 24 })}<span>${ctx.pick(x)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--mist" aria-labelledby="faq-title">
  <div class="wrap faq-layout">
    <div class="faq-layout__head">
      <h2 class="h2" id="faq-title">${t('Questions', 'Pitanja')}</h2>
      <p class="section-lead">${t('Something else on your mind? Call, send a WhatsApp message or use the contact form.', 'Zanima vas nešto drugo? Nazovite, pošaljite poruku na WhatsApp ili pišite kroz obrazac.')}</p>
    </div>
    ${faqList(ctx)}
  </div>
</section>

<section class="section pricing" aria-labelledby="other-title" id="other">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="other-title">${t('Other kinds of business', 'Druge djelatnosti')}</h2>
      <div class="section-head__aside"><p class="section-lead">${t('Most of my time goes to holiday homes. For producers and local businesses I take on a site when it fits the schedule, from two fixed starting points.', 'Najviše vremena posvećujem kućama za odmor. Proizvođačima i lokalnim tvrtkama radim stranicu kad stane u raspored, od dvije fiksne početne cijene.')}</p></div>
    </div>
    ${packagesGrid(ctx)}
    <div class="pricing__foot"><p>${vatNote(ctx)}</p>${others.map((a) => more(ctx.url(a.key), ctx.pick(a.link))).join('')}</div>
  </div>
</section>

${ctaBand(ctx)}`;

  return {
    title: t('Villa Direct: websites for holiday homes around Pula | Matelion Studio', 'Villa Direct: stranice za kuće za odmor oko Pule | Matelion Studio'),
    description: t(`Your holiday home’s own website in Croatian, English and German, with calendar, QR guest guide, Google profile and the first year of care. ${ctx.euro(villaPriceNumber(config))}, example first.`, `Vlastita stranica kuće za odmor na hrvatskom, engleskom i njemačkom, s kalendarom, QR vodičem za goste, Google profilom i prvom godinom brige. ${ctx.euro(villaPriceNumber(config))}, prvo primjer.`),
    body,
    bodyClass: 'page-services',
    jsonld: [
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: ctx.pick(f.q), acceptedAnswer: { '@type': 'Answer', text: faqText(ctx, ctx.pick(f.a)) } })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: VILLA_DIRECT.name,
        description: ctx.pick(VILLA_DIRECT.for),
        serviceType: t('Website design and development for holiday homes', 'Izrada web stranica za kuće za odmor'),
        areaServed: ['Pula', 'Medulin', 'Fažana', 'Vodnjan', 'Ližnjan', 'Marčana'].map((name) => ({ '@type': 'City', name })),
        provider: { '@id': config.siteUrl + '#studio' },
        offers: { '@type': 'Offer', price: String(villaPriceNumber(config)), priceCurrency: 'EUR', seller: { '@id': config.siteUrl + '#studio' } },
      },
    ],
  };
}
