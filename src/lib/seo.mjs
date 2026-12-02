// Structured data shared by every page (schema.org JSON-LD).
// One @graph describes the website, the studio and the current page, so Google,
// Bing and answer engines see the same facts everywhere.

const CRUMB = {
  work: { en: 'Work', hr: 'Radovi' },
  services: { en: 'Services', hr: 'Usluge' },
  studio: { en: 'Studio', hr: 'Studio' },
  contact: { en: 'Contact', hr: 'Kontakt' },
  privacy: { en: 'Privacy', hr: 'Privatnost' },
};

const real = (v) => typeof v === 'string' && v.trim() !== '' && !/^\[|\]/.test(v.trim());

export const studioId = (config) => config.siteUrl + '#studio';

export function studioEntity(ctx) {
  const { config, lang } = ctx;
  const S = config.siteUrl;
  const tel = config.phone ? config.phone.replace(/\s+/g, '') : '';
  return {
    '@type': 'ProfessionalService',
    '@id': studioId(config),
    name: 'Matelion Studio',
    alternateName: 'Matelion',
    ...(real(config.legal.tradeName) ? { legalName: config.legal.tradeName } : {}),
    url: S,
    logo: { '@type': 'ImageObject', url: S + 'assets/img/icon-512.png', width: 512, height: 512 },
    image: S + `assets/img/og-${lang}.png`,
    description: lang === 'hr'
      ? 'Web studio iz Pule: izrada brzih, višejezičnih web stranica za apartmane i vile, proizvođače i lokalne tvrtke u Istri, po fiksnoj cijeni.'
      : 'Web design studio in Pula, Croatia: fast, multilingual websites for holiday homes, producers and local businesses, at a fixed price.',
    slogan: lang === 'hr' ? 'Web stranice koje vode.' : 'Websites built to lead.',
    ...(config.email ? { email: config.email } : {}),
    ...(tel ? { telephone: tel } : {}),
    address: { '@type': 'PostalAddress', ...(real(config.legal.address) ? { streetAddress: config.legal.address.split(',')[0].trim() } : {}), addressLocality: 'Pula', addressRegion: 'Istarska županija', postalCode: '52100', addressCountry: 'HR' },
    geo: { '@type': 'GeoCoordinates', latitude: 44.8666, longitude: 13.8496 },
    areaServed: [
      { '@type': 'City', name: 'Pula' },
      { '@type': 'AdministrativeArea', name: 'Istria' },
      { '@type': 'Country', name: 'Croatia' },
      { '@type': 'Place', name: 'European Union' },
      { '@type': 'Country', name: 'United States' },
    ],
    knowsLanguage: ['hr', 'en'],
    knowsAbout: ['Web design', 'Web development', 'Multilingual websites', 'Direct booking websites', 'Local SEO', 'Google Business Profile', 'Web accessibility', 'Website performance'],
    priceRange: lang === 'en' ? `$${config.usd.start}–$${config.usd.customFrom}+` : `€${config.prices.start}–€${config.prices.customFrom}+`,
    currenciesAccepted: 'EUR, USD',
    founder: { '@type': 'Person', '@id': config.siteUrl + '#founder', name: config.founder, jobTitle: 'Web developer', worksFor: { '@id': studioId(config) } },
    ...(Object.values(config.social).some(Boolean) ? { sameAs: Object.values(config.social).filter(Boolean) } : {}),
    ...(config.contactPoint !== false && (config.email || tel) ? {
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', availableLanguage: ['Croatian', 'English'], ...(config.email ? { email: config.email } : {}), ...(tel ? { telephone: tel } : {}) },
    } : {}),
  };
}

export function siteGraph(ctx, { title, description, jsonld = [] }) {
  const { config, lang, page } = ctx;
  const S = config.siteUrl;
  const url = ctx.abs(page);
  const hasCrumbs = jsonld.some((j) => j['@type'] === 'BreadcrumbList');
  const graph = [
    { '@type': 'WebSite', '@id': S + '#website', url: S, name: 'Matelion Studio', inLanguage: ['en', 'hr'], publisher: { '@id': studioId(config) } },
    studioEntity(ctx),
    {
      '@type': page === 'contact' ? 'ContactPage' : page === 'studio' ? 'AboutPage' : page === 'work' ? 'CollectionPage' : 'WebPage',
      '@id': url + '#webpage',
      url,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': S + '#website' },
      about: { '@id': studioId(config) },
      primaryImageOfPage: { '@type': 'ImageObject', url: S + `assets/img/og-${lang}.png` },
    },
  ];
  if (!hasCrumbs && page !== 'home' && page !== 'notFound') {
    const items = [{ name: 'Matelion Studio', item: ctx.abs('home') }];
    if (CRUMB[page]) items.push({ name: CRUMB[page][lang], item: url });
    else {
      items.push({ name: CRUMB.services[lang], item: ctx.abs('services') });
      items.push({ name: title.split(' | ')[0], item: url });
    }
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
