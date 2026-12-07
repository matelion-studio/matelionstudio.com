// English-only landing page for US clients (see src/data/us-pages.mjs).
import { pageHero, projectCard, packagesGrid, callBtn, faqList, ctaBand } from '../lib/sections.mjs';
import { btn } from '../lib/components.mjs';
import { usPageByKey } from '../data/us-pages.mjs';
import { projectByKey } from '../data/projects.mjs';

export default function usPage(key) {
  return (ctx) => {
    const a = usPageByKey[key];
    const p = projectByKey[a.project];
    const faq = a.faq.map((f) => ({ q: { en: f.q }, a: { en: f.a } }));
    const body = `
${pageHero(ctx, {
      kicker: a.kicker,
      title: a.title,
      lead: a.lead,
      extra: `<div class="page-hero__actions">${callBtn(ctx)}${btn({ href: '#prices', label: 'Pricing', variant: 'ghost', size: 'lg' })}</div>`,
    })}

<section class="section" aria-labelledby="get-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="get-title">What you get</h2></div>
    <ul class="features">
      ${a.features.map(([h, x]) => `<li class="feature"><h3 class="feature__title">${h}</h3><p>${x}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--ink commission" aria-labelledby="how-title">
  <div class="wrap commission__inner">
    <h2 class="h2" id="how-title">How it works</h2>
    <p class="section-lead">A short written brief, a fixed price in writing, and a first version in 7 days. A call only if you want one. Nothing is coded before you say yes.</p>
    <p>If the first design draft isn’t right for you, I make a second one at no charge. If the second isn’t right either, I refund your deposit in full.</p>
  </div>
</section>

<section class="section section--mist" aria-labelledby="example-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="example-title">An example</h2>
      <div class="section-head__aside"><p class="section-lead">${p.concept ? 'A concept project, labelled as one: it shows what this kind of site can look like.' : 'A site built for a real client, with its measured speed and accessibility.'}</p></div>
    </div>
    ${projectCard(ctx, p, { size: 'large' })}
  </div>
</section>

<section class="section pricing" aria-labelledby="prices-title" id="prices">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="prices-title">Fixed price, agreed in writing</h2></div>
    ${packagesGrid(ctx)}
  </div>
</section>

<section class="section section--mist" aria-labelledby="afaq-title">
  <div class="wrap faq-layout">
    <div class="faq-layout__head"><h2 class="h2" id="afaq-title">Questions</h2></div>
    ${faqList(ctx, faq)}
  </div>
</section>

${ctaBand(ctx)}`;

    return {
      title: `${a.title} | Matelion Studio`,
      description: a.description,
      body,
      bodyClass: `page-audience page-us`,
      jsonld: [
        { '@context': 'https://schema.org', '@type': 'Service', name: a.title, description: a.description, serviceType: 'Website design and development', areaServed: { '@type': 'Country', name: 'United States' }, provider: { '@type': 'ProfessionalService', '@id': ctx.config.siteUrl + '#studio', name: 'Matelion Studio', url: ctx.config.siteUrl }, offers: { '@type': 'Offer', priceCurrency: 'USD', price: String(ctx.config.usd.start) } },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      ],
    };
  };
}
