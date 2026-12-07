// Work index.
import { icon } from '../lib/icons.mjs';
import { pageHero, projectCard, ctaBand } from '../lib/sections.mjs';
import { PROJECTS } from '../data/projects.mjs';

export default function work(ctx) {
  const { t } = ctx;
  const principles = [
    { icon: 'gauge', title: t('Fast on a phone signal', 'Brzo i na mobilnom signalu'), text: t('Pages are weighed in kilobytes, not megabytes, and checked on a slow simulated phone.', 'Stranice se mjere u kilobajtima, ne u megabajtima, i provjeravaju na sporom simuliranom mobitelu.') },
    { icon: 'globe', title: t('Every language, properly', 'Svaki jezik kako treba'), text: t('Each language gets its own texts, dates and prices, and visitors can switch in one tap.', 'Svaki jezik dobiva svoje tekstove, datume i cijene, a posjetitelj ga mijenja jednim dodirom.') },
    { icon: 'check', title: t('Tested before you see it', 'Testirano prije nego što vidite'), text: t('Automated checks cover forms, calendars, keyboard use and screen sizes before every launch.', 'Automatizirane provjere pokrivaju obrasce, kalendare, rad s tipkovnicom i veličine ekrana prije svake objave.') },
    { icon: 'key', title: t('Easy for the owner', 'Jednostavno za vlasnika'), text: t('Prices, dates and contact details sit in one commented file. Change them yourself, or send me a message and I do it.', 'Cijene, datumi i kontakt podaci nalaze se u jednoj datoteci s komentarima. Mijenjate ih sami ili mi pošaljete poruku pa to napravim ja.') },
  ];
  const body = `
${pageHero(ctx, {
    title: t('Selected work', 'Odabrani radovi'),
    lead: t('Three builds for the kinds of business I work with: a holiday house, an olive oil producer and a barbershop. Each page shows what was built and how it measured.', 'Tri projekta za djelatnosti s kojima radim: kuću za odmor, proizvođača maslinova ulja i brijačnicu. Svaka stranica pokazuje što je napravljeno i kako je izmjereno.'),
  })}
<section class="section section--mist" aria-label="${t('Projects', 'Projekti')}">
  <div class="wrap work-list">
    ${PROJECTS.map((p, i) => projectCard(ctx, p, { size: i === 0 ? 'large' : 'wide', headingLevel: 2 })).join('')}
    <p class="work-list__note">${t('Crvenica and Ridgeback Barber Co. are concepts: the businesses are invented so the sites can show complete, realistic examples. Villa Istra Kamenjak is a real property.', 'Crvenica i Ridgeback Barber Co. su koncepti: tvrtke su izmišljene kako bi stranice pokazale cjelovite, realne primjere. Villa Istra Kamenjak stvarni je objekt.')}</p>
  </div>
</section>
<section class="section" aria-labelledby="every-title">
  <div class="wrap">
    <div class="section-head">
      <h2 class="h2" id="every-title">${t('What every project has in common', 'Što je zajedničko svim projektima')}</h2>
    </div>
    <ul class="principles">
      ${principles.map((p) => `<li class="principle">${icon(p.icon, { size: 26 })}<h3 class="principle__title">${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ul>
  </div>
</section>
${ctaBand(ctx, { title: t('Your project could be next.', 'Vaš projekt mogao bi biti sljedeći.') })}`;

  return {
    title: t('Website portfolio and examples | Matelion Studio', 'Radovi i primjeri web stranica | Matelion Studio'),
    description: t('Website examples: a holiday house in Premantura, plus two concepts, an Istrian olive oil shop and a barbershop. What was built and how each one measured.', 'Primjeri web stranica: kuća za odmor u Premanturi i dva koncepta, istarsko maslinovo ulje i brijačnica. Što je izrađeno i kako je izmjereno.'),
    body,
    bodyClass: 'page-work',
  };
}
