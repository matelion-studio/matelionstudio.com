// Case study template, one page per project.
import { icon, bracket } from '../lib/icons.mjs';
import { btn, deviceShot, shotImg, conceptTag, esc } from '../lib/components.mjs';
import { ctaBand, ctaBandOther } from '../lib/sections.mjs';
import { PROJECTS, projectByKey } from '../data/projects.mjs';

export default function caseStudy(key) {
  return (ctx) => {
    const { t } = ctx;
    const p = projectByKey[key];
    const i = PROJECTS.findIndex((x) => x.key === key);
    const next = PROJECTS[(i + 1) % PROJECTS.length];

    const meta = [
      [t('Type', 'Vrsta'), ctx.pick(p.type)],
      [t('Year', 'Godina'), p.year],
      [t('Languages', 'Jezici'), p.languages.join(', ')],
      [t('Work', 'Posao'), ctx.pick(p.services).join(', ')],
    ];

    const gallery = p.gallery.map((g) => {
      const caption = ctx.pick(g.caption);
      if (g.kind === 'm') {
        return `<figure class="gallery__item gallery__item--phone"><div class="phone-frame">${shotImg(ctx, g.img, { kind: 'm', alt: caption, sizes: '(min-width: 1100px) 300px, 60vw' })}</div><figcaption>${caption}</figcaption></figure>`;
      }
      return `<figure class="gallery__item gallery__item--desktop${g.crop ? ' gallery__item--crop' : ''}"><div class="browser-frame"><div class="device-bar" aria-hidden="true"><span class="device-dots"><i></i><i></i><i></i></span><span class="device-url">${esc(p.liveLabel)}</span></div><div class="browser-frame__view">${shotImg(ctx, g.img, { kind: 'd', alt: caption, sizes: '(min-width: 1100px) 760px, 92vw' })}</div></div><figcaption>${caption}</figcaption></figure>`;
    }).join('');

    const body = `
<section class="case-hero">
  <div class="wrap">
    <nav class="breadcrumb" aria-label="${t('Breadcrumb', 'Putanja')}">
      <a href="${ctx.url('work')}">${t('Work', 'Radovi')}</a>${bracket('right')}<span aria-current="page">${esc(p.name)}</span>
    </nav>
    <div class="case-hero__grid">
      <div class="case-hero__copy">
        <p class="case-hero__type">${ctx.pick(p.type)} ${conceptTag(ctx, p)}</p>
        <h1 class="case-hero__title">${esc(p.name)}</h1>
        <p class="case-hero__lead">${ctx.pick(p.intro)}</p>
        ${p.live ? `<div class="case-hero__actions">${btn({ href: p.live, label: t('Open the live preview', 'Otvorite stranicu uživo'), variant: 'cyan', iconName: 'external', external: true })}</div>` : ''}
      </div>
      <dl class="case-meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
  </div>
  <div class="case-hero__shot wrap">${deviceShot(ctx, p, { size: 'hero', eager: true })}</div>
</section>

${p.concept ? `<div class="wrap"><p class="concept-note">${icon('pen', { size: 20 })}<span>${ctx.pick(p.conceptNote)}</span></p></div>` : ''}

<section class="section case-brief" aria-labelledby="brief-title">
  <div class="wrap case-split">
    <h2 class="h2" id="brief-title">${t('The brief', 'Zadatak')}</h2>
    <p class="case-brief__text">${ctx.pick(p.brief)}</p>
  </div>
</section>

<section class="section section--mist" aria-labelledby="built-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="built-title">${t('What I built', 'Što sam napravio')}</h2></div>
    <ul class="features">
      ${p.features.map((f) => { const [h, x] = ctx.pick(f); return `<li class="feature"><h3 class="feature__title">${h}</h3><p>${x}</p></li>`; }).join('')}
    </ul>
  </div>
</section>

${p.quote ? `<section class="section quote-band" aria-label="${t('What the client says', 'Što kaže klijent')}">
  <figure class="wrap quote">
    <blockquote class="quote__text"><p>${ctx.pick(p.quote.text)}</p></blockquote>
    <figcaption class="quote__by"><strong>${esc(p.quote.name)}</strong>${p.quote.role ? `, ${esc(ctx.pick(p.quote.role))}` : ''}</figcaption>
  </figure>
</section>` : ''}

<section class="section case-gallery" aria-label="${t('Screens', 'Ekrani')}">
  <div class="wrap gallery gallery--${p.key}">${gallery}</div>
</section>

<section class="section section--ink case-metrics" aria-labelledby="metrics-title">
  <div class="wrap">
    <div class="section-head section-head--split">
      <h2 class="h2" id="metrics-title">${p.metricsNote ? t('How it measured', 'Kako je izmjereno') : t('In numbers', 'U brojkama')}</h2>
      <p class="section-lead">${ctx.pick(p.tech)}</p>
    </div>
    <dl class="metrics">${p.metrics.map((m) => `<div class="metric"><dt>${ctx.pick(m.label)}</dt><dd>${m.value}</dd></div>`).join('')}</dl>
    ${p.metricsNote ? `<p class="metrics__note">${ctx.pick(p.metricsNote)}</p>` : ''}
  </div>
</section>

<nav class="case-next" aria-label="${t('Next project', 'Sljedeći projekt')}">
  <a class="case-next__link wrap" href="${ctx.url(next.key)}">
    <span class="case-next__label">${t('Next project', 'Sljedeći projekt')}</span>
    <span class="case-next__name">${esc(next.name)}${bracket('right')}</span>
    <span class="case-next__type">${ctx.pick(next.type)}</span>
  </a>
</nav>

${p.concept ? ctaBandOther(ctx, { title: t('Want something like this for your business?', 'Želite nešto slično za svoj posao?') }) : ctaBand(ctx, { title: t('Want a site like this for your house?', 'Želite ovakvu stranicu za svoju kuću?') })}`;

    return {
      title: `${p.name} | ${t('Work', 'Radovi')} | Matelion Studio`,
      description: ctx.pick(p.short),
      body,
      bodyClass: `page-case case-${p.key}`,
      jsonld: [
        {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.name,
          about: ctx.pick(p.type),
          description: ctx.pick(p.intro),
          dateCreated: String(p.year),
          inLanguage: ctx.lang,
          creator: { '@type': 'ProfessionalService', '@id': ctx.config.siteUrl + '#studio', name: 'Matelion Studio', url: ctx.config.siteUrl },
          ...(p.live ? { url: p.live } : {}),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Matelion Studio', item: ctx.abs('home') },
            { '@type': 'ListItem', position: 2, name: t('Work', 'Radovi'), item: ctx.abs('work') },
            { '@type': 'ListItem', position: 3, name: p.name, item: ctx.abs(key) },
          ],
        },
      ],
    };
  };
}
