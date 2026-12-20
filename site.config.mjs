// =============================================================================
// MATELION STUDIO · SITE SETTINGS
// The one file to edit for contact details, prices and availability.
// After changing anything here, run:  node build.mjs
// Lines marked  >>> CONFIRM  are suggestions that need your decision before launch.
// =============================================================================

export default {
  name: 'Matelion Studio',

  // Founder name as it appears on the site.
  founder: 'Matteo',
  // Portrait for the studio pages, e.g. 'img/matteo.jpg' inside src/assets.
  // Until it is set, the lion stands in. A real photo builds more trust. >>> CONFIRM
  founderPhoto: '',

  // While true, every page carries <meta name="robots" content="noindex"> so search
  // engines ignore the draft. Set to false on launch day.
  draft: false,

  // Final address of the site, with a trailing slash. Used for canonical links,
  // the sitemap and social previews.                                   >>> CONFIRM
  siteUrl: 'https://matelionstudio.com/',

  // 'html'  = links end in .html (works when opening files locally, GitHub Pages, Netlify)
  // 'clean' = links without .html (Cloudflare Pages, Netlify with pretty URLs)
  linkStyle: 'clean',   // Cloudflare Pages serves /work for work.html. To preview from disk, use 'html'.

  // Contact details. Empty values are hidden everywhere on the site.
  // Company that serves the site, named in the privacy notice.
  host: { en: 'Cloudflare Pages (Cloudflare, Inc.)', hr: 'Cloudflare Pages (Cloudflare, Inc.)' },

  // Search engine ownership checks (Bing Webmaster Tools).
  verification: { bing: '2F502D8D67917F940749A6344D0D8F93' },

  email: 'hello@matelionstudio.com',       // Google Workspace alias of matteo@matelionstudio.com
  phone: '+385 98 917 5577',              // shown with a call link
  whatsapp: '385989175577',                // digits only with country code, e.g. '385912345678'
  viber: '+385989175577',                  // number with + and country code; empty hides the Viber link
  city: { en: 'Pula, Istria, Croatia', hr: 'Pula, Istra, Hrvatska' },

  // Optional line in the hero, menu and contact page, e.g.
  // { en: 'Next free slot: February', hr: 'Sljedeći slobodan termin: veljača' }.
  // null hides it everywhere.
  availability: null,
  replyTime: { en: 'Reply within one working day', hr: 'Odgovor u roku od jednog radnog dana' },

  // Contact form delivery. Create a free key at https://web3forms.com (the key is meant
  // to be public). Without a key the form opens the visitor's email app with the
  // message ready, so no enquiry is lost.
  web3formsKey: '83f2a3d0-6fb2-40c2-bbc5-2275eb05940e',

  // Villa Direct, the one product (playbook V2, December 2026). Both languages show euros.
  // pilotUntil: last day a pilot deposit can be paid. After that date, or when
  // pilotSpotsLeft reaches 0, the build hides the pilot price and shows only the list price.
  villaDirect: {
    list: 1490,            // with the first year of care
    pilot: 890,            // pilot price, first year of care included   >>> CONFIRM
    pilotUntil: '2027-04-30',
    pilotSpots: 5,
    pilotSpotsLeft: 5,     // lower it by one after each pilot deposit
    renewFull: 590,        // full care, per year, from the second year
    renewLean: 290,        // lean care, per year
    extraLanguage: 150,    // a fourth language, the only public extra
  },
  // Other kinds of business (inbound only, after the holiday-home builds).
  // Shown on the producer and local business pages.
  prices: { start: 590, business: 1190 },
  // Link to a booking page for the free 20-minute call (Cal.com, Calendly, Google
  // Calendar booking page...). Empty hides the "Book a time" links.
  bookingUrl: '',
  // Cloudflare Web Analytics: no cookies, anonymous visit counts. Turn it on in the
  // Cloudflare dashboard (Workers & Pages > project > Metrics > Web Analytics); this
  // switch only opens the security policy for the beacon and updates the privacy text.
  cloudflareAnalytics: true,
  // Paušalni obrt is outside the VAT system, so prices are final.
  vatNote: true,

  // Legal details required on a business website (Zakon o elektroničkoj trgovini).
  // Fill in after the obrt is registered.                                >>> CONFIRM
  legal: {
    // Copy these from the rješenje and obrtnica, character by character.
    tradeName: 'Matelion Studio, obrt za razvoj web stranica, vl. Matteo Pajković',
    owner: '',        // already part of the trade name
    address: 'Ulica Kamenjak 7, 52100 Pula',
    oib: '',          // not required while the obrt is outside VAT (ZET, Article 6)
    register: '99426404',  // matični broj obrta, Obrtni registar
  },

  // Profiles shown in the footer. Leave empty to hide.
  social: {
    linkedin: 'https://www.linkedin.com/company/matelionstudio/',
    instagram: 'https://www.instagram.com/matelionstudio/',
    facebook: 'https://www.facebook.com/profile.php?id=61597254262619',
    x: 'https://x.com/matelionstudio',
    github: 'https://github.com/matelion-studio',
  },
};
