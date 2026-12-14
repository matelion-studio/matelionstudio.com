// Packages, care plans, add-ons, typical projects and FAQ (playbook, Nov 2026).
// Prices come from site.config.mjs.
// The Croatian site shows euro prices, the English site the same packages in US dollars.

export const PACKAGES = [
  {
    key: 'start',
    name: { en: 'Start', hr: 'Start' },
    kind: { en: 'One-page website', hr: 'Jednostranični web' },
    for: { en: 'For a trade, a single offer or one apartment.', hr: 'Za obrt, jednu ponudu ili jedan apartman.' },
    includes: [
      { en: 'One long page, designed for phones first', hr: 'Jedna duga stranica, dizajnirana prvo za mobitel' },
      { en: 'One language', hr: 'Jedan jezik' },
      { en: 'Enquiry form and map', hr: 'Obrazac za upit i karta' },
      { en: 'Google Business Profile set up', hr: 'Postavljanje Google profila tvrtke' },
      { en: 'Search basics: titles, descriptions, sitemap', hr: 'Osnove za tražilice: naslovi, opisi, sitemap' },
    ],
    time: { en: 'About 7 days', hr: 'Oko 7 dana' },
    line: { en: 'Start is a one-page site.', hr: 'Start je stranica na jednoj stranici.' },
  },
  {
    key: 'business',
    featured: true,
    name: { en: 'Business', hr: 'Business' },
    kind: { en: 'Website up to 5 pages', hr: 'Web do 5 stranica' },
    for: { en: 'For hosts with several units, producers and local businesses.', hr: 'Za iznajmljivače s više jedinica, proizvođače i lokalne tvrtke.' },
    includes: [
      { en: 'Up to five pages', hr: 'Do pet stranica' },
      { en: 'Two languages', hr: 'Dva jezika' },
      { en: 'Photo gallery', hr: 'Galerija fotografija' },
      { en: 'Availability or a price list', hr: 'Prikaz zauzetosti ili cjenik' },
      { en: 'An automatic reply to every enquiry', hr: 'Automatski odgovor na svaki upit' },
      { en: 'Technical search setup', hr: 'Tehničke postavke za tražilice' },
    ],
    time: { en: 'About 2 weeks', hr: 'Oko 2 tjedna' },
    line: { en: 'Business has up to five pages, a gallery and an automatic reply to every inquiry.', hr: 'Business ima do pet stranica, galeriju i automatski odgovor na svaki upit.' },
  },
  {
    key: 'premium',
    name: { en: 'Premium', hr: 'Premium' },
    kind: { en: 'Website up to 8 pages', hr: 'Web do 8 stranica' },
    for: { en: 'For villas and holiday homes with guests from several countries.', hr: 'Za vile i kuće za odmor s gostima iz više zemalja.' },
    includes: [
      { en: 'Up to eight pages', hr: 'Do osam stranica' },
      { en: 'Up to four languages', hr: 'Do četiri jezika' },
      // Booked dates come in from Booking and Airbnb through their iCal links (Cloudflare Worker).
      { en: 'Availability calendar (can be linked to Booking and Airbnb on request), or an order form that adds up the total', hr: 'Kalendar dostupnosti (na upit povezan s Bookingom i Airbnbom) ili narudžba koja sama zbraja iznos' },
      { en: 'I write the texts', hr: 'Tekstove pišem ja' },
      { en: 'Structured data for Google', hr: 'Strukturirani podaci za Google' },
    ],
    time: { en: '2 to 3 weeks', hr: '2 do 3 tjedna' },
    line: { en: 'Premium has up to eight pages, up to four languages, a calendar and copywriting.', hr: 'Premium ima do osam stranica, do četiri jezika, kalendar i tekstove.' },
  },
];

// Monthly care plans (one price for the whole EU).
export const CARE = [
  {
    key: 'basic',
    name: { en: 'Basic', hr: 'Osnovno' },
    includes: { en: 'Uptime monitoring, SSL and backups, one small edit a month', hr: 'Nadzor rada stranice, SSL i sigurnosne kopije, jedna sitna izmjena mjesečno' },
  },
  {
    key: 'growth',
    featured: true,
    name: { en: 'Growth', hr: 'Rast' },
    includes: { en: 'Everything in Basic, up to an hour of edits, Google Business Profile upkeep, a monthly report on visits and enquiries, new prices and dates before the season', hr: 'Sve iz Osnovnog, do sat vremena izmjena, održavanje Google profila tvrtke, mjesečni izvještaj o posjetima i upitima, nove cijene i datumi prije sezone' },
  },
  {
    key: 'partner',
    name: { en: 'Partner', hr: 'Partner' },
    includes: { en: 'Everything in Growth, one new page or article a month, tracking of enquiries and reviews, a meeting every three months, priority in the queue', hr: 'Sve iz Rasta, jedna nova stranica ili članak mjesečno, praćenje upita i recenzija, sastanak svaka tri mjeseca, prednost u redu' },
  },
];

export const ADDONS = [
  { key: 'language', name: { en: 'Extra language with translation', hr: 'Dodatni jezik s prijevodom' } },
  { key: 'page', name: { en: 'Extra page', hr: 'Dodatna stranica' } },
  { key: 'copy', name: { en: 'Copywriting per page', hr: 'Tekst po stranici' } },
  { key: 'gbp', name: { en: 'Google Business Profile set up', hr: 'Postavljanje Google profila tvrtke' } },
];

export const INCLUDED = [
  { icon: 'layers', en: 'A design made for your business, not a template', hr: 'Dizajn napravljen za vaš posao, ne predložak' },
  { icon: 'gauge', en: 'Pages that load fast, even on a phone signal', hr: 'Stranice koje se brzo učitavaju i na mobilnom signalu' },
  { icon: 'check', en: 'Built and tested against WCAG 2.2 AA: contrast, keyboard, screen readers', hr: 'Izrađeno i testirano prema WCAG 2.2 AA: kontrast, tipkovnica, čitači ekrana' },
  { icon: 'website', en: 'Tested on phones, tablets and desktops, in every language', hr: 'Testirano na mobitelima, tabletima i računalima, na svakom jeziku' },
  { icon: 'shield', en: 'No cookies or trackers, unless you ask for analytics', hr: 'Bez kolačića i praćenja, osim ako ne želite analitiku' },
  { icon: 'key', en: 'The code, the domain and the content are yours', hr: 'Kod, domena i sadržaj su vaši' },
];

// price: package price plus add-ons, computed in services.mjs.
export const EXAMPLES = [
  { what: { en: 'A trade or one apartment, one page in one language', hr: 'Obrt ili jedan apartman, jedna stranica na jednom jeziku' }, pkg: 'start', addons: [] },
  { what: { en: 'The same apartment in Croatian and German', hr: 'Isti apartman na hrvatskom i njemačkom' }, pkg: 'start', addons: ['language'] },
  { what: { en: 'A family winery with a story, a price list and an enquiry form', hr: 'Obiteljska vinarija s pričom, cjenikom i obrascem za upit' }, pkg: 'business', addons: [] },
  { what: { en: 'A house with four apartments, a calendar and three languages', hr: 'Kuća s četiri apartmana, kalendarom i tri jezika' }, pkg: 'premium', addons: [] },
];

const GUARANTEE = {
  en: 'If the first design draft isn’t right for you, I make a second one at no charge. If the second isn’t right either, I refund your deposit in full.',
  hr: 'Ako vam prvi nacrt dizajna ne odgovara, radim drugi bez naplate. Ako ne odgovara ni drugi, vraćam cijeli avans.',
};
export { GUARANTEE };

export const FAQ = [
  {
    q: { en: 'How long does a website take?', hr: 'Koliko traje izrada stranice?' },
    a: {
      en: 'You see the first version 7 days after I receive your texts and photos. A one-page site launches in about a week, a business site in about two, and Premium in two to three. Most of the waiting is for texts and photos, so you get a short checklist on day one.',
      hr: 'Prva verzija stiže 7 dana nakon što dobijem tekstove i fotografije. Jednostranični web objavljen je za oko tjedan dana, poslovna stranica za oko dva tjedna, a Premium za dva do tri. Najviše se čeka na tekstove i fotografije, pa prvi dan dobivate kratak popis što pripremiti.',
    },
  },
  {
    q: { en: 'What if I don’t like the design?', hr: 'Što ako mi se dizajn ne svidi?' },
    a: GUARANTEE,
  },
  {
    q: { en: 'What do I need to prepare?', hr: 'Što trebam pripremiti?' },
    a: {
      en: 'Your logo if you have one, your photos and a few sentences about your business. I can write and translate the texts. If the photos are not good enough, we plan new ones before the build starts.',
      hr: 'Logo ako ga imate, fotografije i nekoliko rečenica o svom poslu. Tekstove mogu napisati i prevesti ja. Ako fotografije nisu dovoljno dobre, nove planiramo prije početka izrade.',
    },
  },
  {
    q: { en: 'Can I change prices and texts myself?', hr: 'Mogu li sam mijenjati cijene i tekstove?' },
    a: {
      en: 'You can: prices, dates and short texts sit in one clearly commented file, with a short guide. Most owners prefer to send me a message instead, and with the Growth plan I make the change for you.',
      hr: 'Možete: cijene, datumi i kratki tekstovi nalaze se u jednoj datoteci s jasnim komentarima, uz kratke upute. Većina vlasnika radije pošalje poruku, a uz paket Rast izmjenu napravim ja.',
    },
  },
  {
    q: { en: 'Do you take care of hosting and the domain?', hr: 'Brinete li se o hostingu i domeni?' },
    a: {
      en: 'I set up the domain and hosting in your name, so you own both. A site built like this can be hosted for free, so you only pay for the domain. If you want me to look after the site, there is a monthly care plan.',
      hr: 'Domenu i hosting postavljam na vaše ime, pa su oboje vaši. Stranica izrađena ovako može se besplatno hostati, pa plaćate samo domenu. Ako želite da o stranici brinem ja, postoji mjesečni paket od {{CARE_BASIC}}.',
    },
  },
  {
    q: { en: 'Why not WordPress?', hr: 'Zašto ne WordPress?' },
    a: {
      en: 'For most small businesses a custom-built site loads faster and needs no plugin updates. With pay once, there are no required monthly costs. The $0 upfront option is paid monthly for at least 12 months. If you publish news every day, I will tell you whether a content system suits you better.',
      hr: 'Za većinu malih tvrtki stranica izrađena po mjeri brže se učitava, ne traži ažuriranje dodataka i nema obveznih mjesečnih troškova. Ako objavljujete vijesti svaki dan, reći ću vam odgovara li vam više sustav za upravljanje sadržajem.',
    },
  },
  {
    q: { en: 'Do you work with clients outside Croatia?', hr: 'Radite li s klijentima izvan Hrvatske?' },
    a: {
      en: 'Yes. I work in English and Croatian, over video calls and email, with clients anywhere, and I am online during US mornings.',
      hr: 'Da. Radim na hrvatskom i engleskom, putem videopoziva i e-pošte, s klijentima bilo gdje.',
    },
  },
  {
    q: { en: 'How does payment work?', hr: 'Kako se plaća?' },
    a: {
      en: 'With pay once, you pay half before we start and half before launch. With $0 upfront, you pay a fixed monthly amount instead. The price is agreed in writing before any work begins, and it does not change unless you add something new.',
      hr: 'Pola prije početka, pola prije objave. Cijena se dogovara u pisanom obliku prije početka rada i ne mijenja se, osim ako ne dodate nešto novo.',
    },
  },
  {
    q: { en: 'What happens after launch?', hr: 'Što nakon objave?' },
    a: {
      en: 'Small fixes in the first 30 days are free. After that you choose: edits when you need them, or a monthly care plan with edits included.',
      hr: 'Sitne ispravke u prvih 30 dana radim bez naplate. Nakon toga birate: izmjene po potrebi ili mjesečni paket u kojem su izmjene uključene.',
    },
  },
];

// English site only. The same three packages, paid monthly. Do not render this
// on the Croatian site: those pages must stay unchanged.
export const UPFRONT = {
  title: 'Prefer $0 upfront?',
  intro: 'The same three packages, paid monthly instead of upfront. Hosting and website care are included, with a 12-month minimum contract.',
  cards: [
    {
      key: 'start',
      name: 'Start',
      kind: 'One-page website',
      for: 'For a trade, a single offer or one apartment',
      includes: [
        'Everything in the Start package',
        'Hosting included',
        'Website care: Basic plan included',
      ],
      button: 'Ask about Start, $0 upfront',
    },
    {
      key: 'business',
      featured: true,
      name: 'Business',
      kind: 'Website up to 5 pages',
      for: 'For hosts with several units, producers and local businesses',
      includes: [
        'Everything in the Business package',
        'Hosting included',
        'Website care: Growth plan included',
      ],
      button: 'Ask about Business, $0 upfront',
    },
    {
      key: 'premium',
      name: 'Premium',
      kind: 'Website up to 8 pages',
      for: 'For villas and holiday homes with guests from several countries',
      includes: [
        'Everything in the Premium package',
        'Hosting included',
        'Website care: Growth plan included',
      ],
      button: 'Ask about Premium, $0 upfront',
    },
  ],
  comparisonTitle: 'Pay once or $0 upfront',
  comparison: [
    'With pay once, you pay a fixed price and the site is yours from launch. Care is optional.',
    'With $0 upfront, you pay nothing upfront, then a monthly amount for at least 12 months, with hosting and care included. After 12 paid months, the site is yours.',
  ],
  howTitle: 'How it works',
  how: [
    '12-month minimum. The monthly price is fixed in writing before we start.',
    'If you leave before month 12, you pay only the unpaid part of the build cost for the remaining months, not the care fees.',
    'The domain is yours from day one.',
    'After 12 paid months, the website is yours, with no buyout fee. You can then keep the care plan at the regular price or cancel it.',
    'Prices are final. The business is not VAT-registered, so no VAT is added.',
  ],
  faq: [
    {
      q: 'What does $0 upfront mean?',
      a: 'You pay nothing upfront, just a fixed monthly amount: $149 for Start, $299 for Business or $429 for Premium. Hosting and care are included, and the minimum term is 12 months.',
    },
    {
      q: 'What happens if I cancel before 12 months?',
      a: 'You pay only the unpaid part of the build cost for the remaining months, not the care fees. The exact terms are in your contract before we start.',
    },
    {
      q: 'Who owns the domain and the website?',
      a: 'The domain is yours from day one. After 12 paid months, the website, code and design are yours, with no buyout fee. You can then keep the care plan at the regular price or cancel it.',
    },
    {
      q: 'Can I still pay once?',
      a: 'Yes. Pay once (Start from $990, Business from $1,990, Premium from $3,490) and the site is yours from launch, with optional monthly care. Both options are available for every package.',
    },
  ],
};
