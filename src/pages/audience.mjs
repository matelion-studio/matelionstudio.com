// Landing page for one kind of business (see src/data/audiences.mjs).
import { btn } from '../lib/components.mjs';
import { pageHero, projectCard, packagesGrid, pricingFoot, callBtn, faqList, ctaBand } from '../lib/sections.mjs';
import { audienceByKey } from '../data/audiences.mjs';
import { projectByKey } from '../data/projects.mjs';
import { PACKAGES } from '../data/offer.mjs';

export default function audiencePage(key) {
  return (ctx) => {
    const { t, pick, config } = ctx;
    const a = audienceByKey[key];
    const p = projectByKey[a.project];
    const pkg = PACKAGES.find((x) => x.key === a.package);
    const faq = a.faq;
    const note = (a.packageNote.hr || '').replace(/\{\{(\w+)\}\}/g, (_, k) => ctx.euro(config.prices[k]));

    const body = `
${pageHero(ctx, {
      kicker: pick(a.who),
      title: pick(a.title),
      lead: pick(a.lead),
      extra: `<div class="page-hero__actions">
        ${ctx.lang === 'en' ? callBtn(ctx, { hash: 'package-' + a.package }) : btn({ href: ctx.url('contact', ctx.lang, 'package-' + a.package), label: 'Pokrenite projekt', variant: 'cyan', size: 'lg' })}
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

${a.commission && ctx.lang === 'hr' ? `<section class="section section--ink commission" aria-labelledby="comm-title">
  <div class="wrap commission__inner">
    <h2 class="h2" id="comm-title">Koliko vas košta platforma</h2>
    <p class="section-lead">Platforma za svaku rezervaciju uzme proviziju od oko 15 %, a na nju plaćate i PDV. Na rezervaciju od 2.000 € to je oko 375 €.</p>
    <p>Vlastita stranica ne zamjenjuje platformu. Ona je za goste koji vas već znaju: povratnike, preporuke i one koji vas potraže imenom.</p>
    <p class="commission__punch">Četiri izravne rezervacije vrate cijenu paketa Business.</p>
  </div>
</section>` : ''}

<section class="section section--mist" aria-labelledby="example-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="example-title">${t('An example', 'Primjer')}</h2>
      <div class="section-head__aside"><p class="section-lead">${p.concept
        ? t('A concept project, labelled as one: it shows what this kind of site can look like.', 'Konceptni projekt, označen kao koncept: pokazuje kako ovakva stranica može izgledati.')
        : t('A site built for a real client, with the numbers it measured.', 'Stranica izrađena za stvarnog klijenta, s izmjerenim rezultatima.')}</p></div>
    </div>
    ${projectCard(ctx, p, { size: 'large' })}
  </div>
</section>

<section class="section pricing" aria-labelledby="prices-title" id="prices">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="prices-title">${t('Fixed price, agreed in writing', 'Cijene')}</h2>
      ${ctx.lang === 'hr' ? `<div class="section-head__aside"><p class="section-lead">${note}</p></div>` : ''}
    </div>
    ${packagesGrid(ctx)}
    <div class="pricing__foot">${pricingFoot(ctx)}</div>
  </div>
</section>

<section class="section section--mist" aria-labelledby="afaq-title">
  <div class="wrap faq-layout">
    <div class="faq-layout__head"><h2 class="h2" id="afaq-title">${t('Questions', 'Pitanja')}</h2></div>
    ${faqList(ctx, faq)}
  </div>
</section>

${ctaBand(ctx)}`;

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
          areaServed: [{ '@type': 'AdministrativeArea', name: 'Istria' }, { '@type': 'City', name: 'Pula' }],
          provider: { '@type': 'ProfessionalService', '@id': config.siteUrl + '#studio', name: 'Matelion Studio', url: config.siteUrl },
          ...(ctx.lang === 'hr' ? { offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(config.prices[pkg.key]), description: pick(pkg.name) } } : { offers: { '@type': 'Offer', priceCurrency: 'USD', price: String(config.prices.usdFrom) } }),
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
