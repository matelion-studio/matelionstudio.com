// Routes, languages and the per-page context every template receives.
import path from 'node:path';
import { PROJECTS } from '../data/projects.mjs';
import { AUDIENCES } from '../data/audiences.mjs';
import { US_PAGES } from '../data/us-pages.mjs';

export const LANGS = ['en', 'hr'];

// One entry per page: the output file for each language.
export const ROUTES = {
  home:     { en: 'index.html',                     hr: 'hr/index.html' },
  work:     { en: 'work.html',                      hr: 'hr/radovi.html' },
  // One case study page per project in src/data/projects.mjs
  ...Object.fromEntries(PROJECTS.map((p) => [p.key, { en: `work/${p.slug}.html`, hr: `hr/radovi/${p.slug}.html` }])),
  services: { en: 'services.html',                  hr: 'hr/usluge.html' },
  // One landing page per kind of business in src/data/audiences.mjs
  ...Object.fromEntries(AUDIENCES.map((a) => [a.key, { en: `${a.slug.en}.html`, hr: `hr/${a.slug.hr}.html` }])),
  // English-only pages for US clients
  ...Object.fromEntries(US_PAGES.map((p) => [p.key, { en: p.file }])),
  studio:   { en: 'studio.html',                    hr: 'hr/studio.html' },
  contact:  { en: 'contact.html',                   hr: 'hr/kontakt.html' },
  privacy:  { en: 'privacy.html',                   hr: 'hr/privatnost.html' },
  notFound: { en: '404.html',                       hr: '404.html' },
};

const LOCALES = { en: 'en-GB', hr: 'hr-HR' };

// Turn an output file into the public URL path (clean or .html).
export function publicPath(file, linkStyle) {
  if (linkStyle !== 'clean') return file;
  if (file === 'index.html') return '';
  if (file.endsWith('/index.html')) return file.slice(0, -'index.html'.length);
  return file.replace(/\.html$/, '');
}

export function createContext({ page, lang, config }) {
  const file = ROUTES[page][lang];
  const dir = path.posix.dirname(file);
  // The 404 page is served at any missing address, so it links from the site root.
  const rootRelative = page === 'notFound';

  // Relative link from this page to any other output file.
  const rel = (target) => {
    if (rootRelative) return '/' + target;
    let r = path.posix.relative(dir, target);
    if (r === '') r = path.posix.basename(target);
    return r;
  };

  const ctx = {
    page,
    lang,
    file,
    config,
    locale: LOCALES[lang],
    // Inline translation: t('English', 'Hrvatski')
    t: (en, hr) => (lang === 'hr' ? hr : en),
    // Pick a value from an { en, hr } object.
    pick: (obj) => (obj && typeof obj === 'object' ? obj[lang] ?? obj.en : obj),
    // Link to another page, in this language unless told otherwise.
    url: (key, toLang = lang, hash = '') => {
      // A page without a version in that language links to that language's home page.
      const target = ROUTES[key][toLang] || ROUTES.home[toLang];
      let href = rel(target);
      if (config.linkStyle === 'clean') {
        href = href.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '') || './';
      }
      return href + (hash ? '#' + hash : '');
    },
    // Path to a file in /assets.
    asset: (p) => rel('assets/' + p),
    // Absolute URL for canonical / social tags.
    abs: (key, toLang = lang) => config.siteUrl + publicPath(ROUTES[key][toLang] || ROUTES.home[toLang], config.linkStyle),
    absAsset: (p) => config.siteUrl + 'assets/' + p,
    // Prices formatted the local way: €1,390 in English, 1.390 € in Croatian.
    euro: (n) => new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n),
    number: (n) => new Intl.NumberFormat(LOCALES[lang]).format(n),
  };
  return ctx;
}
