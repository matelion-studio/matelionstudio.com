// The offer (playbook V2, December 2026): one product, Villa Direct, for owners who run
// their own holiday house or villa around Pula. Prices come from site.config.mjs.
// Both languages show euros.

export const VILLA_DIRECT = {
  name: 'Villa Direct',
  kind: { en: 'Your holiday home’s own website', hr: 'Vlastita stranica vaše kuće za odmor' },
  for: {
    en: 'For owners who run their own holiday house or villa, one to six units, around Pula.',
    hr: 'Za vlasnike koji sami vode kuću za odmor ili vilu, od jedne do šest jedinica, oko Pule.',
  },
  includes: [
    { en: 'The site in Croatian, English and German: home, units, gallery, prices and availability, surroundings, contact',
      hr: 'Stranica na hrvatskom, engleskom i njemačkom: početna, jedinice, galerija, cijene i dostupnost, okolica, kontakt' },
    { en: 'Season prices and a calendar fed by Booking.com, Airbnb or your booking software',
      hr: 'Sezonske cijene i kalendar povezan s Bookingom, Airbnbom ili vašim programom za rezervacije' },
    { en: 'Three ways to ask: form, phone and WhatsApp on every page',
      hr: 'Tri načina za upit: obrazac, telefon i WhatsApp na svakoj stranici' },
    { en: 'A guest guide behind a QR code in each unit: house rules, check-in, Wi-Fi, local tips',
      hr: 'Vodič za goste iza QR koda u svakoj jedinici: kućni red, prijava, Wi-Fi, lokalni savjeti' },
    { en: 'Your Google profile set up and linked to the site', hr: 'Google profil postavljen i povezan sa stranicom' },
    { en: 'Inquiries and guide scans counted, without cookies', hr: 'Brojanje upita i skeniranja vodiča, bez kolačića' },
    { en: 'Domain, hosting and code in your name', hr: 'Domena, hosting i kod glase na vas' },
    { en: 'The first year of care', hr: 'Prva godina brige o stranici' },
  ],
  excluded: {
    en: 'Not included: photography, advertising, online payment built to order, custom features, and any promise of bookings or a place in search results.',
    hr: 'Nije uključeno: fotografiranje, oglašavanje, online plaćanje izrađeno po mjeri, posebne funkcije i bilo kakvo obećanje rezervacija ili mjesta na tražilicama.',
  },
};

// The first year of care, included in the price.
export const CARE_YEAR = [
  { when: { en: 'March', hr: 'Ožujak' },
    what: { en: 'Season update: prices, calendar links, new photos.', hr: 'Priprema za sezonu: cijene, poveznice kalendara, nove fotografije.' } },
  { when: { en: 'May to October', hr: 'Svibanj do listopada' },
    what: { en: 'Every month a test inquiry, a calendar check and a two-line result: scans, inquiries, anything fixed.', hr: 'Svaki mjesec probni upit, provjera kalendara i kratka poruka: skeniranja, upiti, što je popravljeno.' } },
  { when: { en: 'October', hr: 'Listopad' },
    what: { en: 'A one-page season report with the counted numbers and one suggestion.', hr: 'Izvještaj o sezoni na jednoj stranici, s izbrojenim upitima i jednim prijedlogom.' } },
  { when: { en: 'All year', hr: 'Cijele godine' },
    what: { en: 'A reply the same working day, faults included.', hr: 'Odgovor isti radni dan, i kad nešto ne radi.' } },
];

// The way a house gets its site (playbook V2: example first, then a visit, then one offer).
export const STEPS = [
  { title: { en: 'A short conversation', hr: 'Kratak razgovor' },
    text: { en: 'You tell me about your house and last season: who your guests are and how they find you.', hr: 'Kažete mi nešto o kući i prošloj sezoni: tko su vam gosti i kako vas pronalaze.' },
    get: { en: 'An honest answer on whether your own site makes sense for you.', hr: 'Iskren odgovor ima li vlastita stranica smisla za vas.' } },
  { title: { en: 'An example of your own house', hr: 'Primjer vaše kuće' },
    text: { en: 'I make an example of how your own site would look, from your public listing. It is private, and I delete it if you are not interested.', hr: 'Napravim primjer kako bi izgledala vaša stranica, prema vašem javnom oglasu. Primjer je privatan i brišem ga ako vas ne zanima.' },
    get: { en: 'Something concrete to look at, before any money.', hr: 'Nešto konkretno za pogledati, prije bilo kakvog plaćanja.' } },
  { title: { en: 'A visit and one offer', hr: 'Posjet i jedna ponuda' },
    text: { en: 'I come to the house, we go through the example and the commission sum with your own numbers, and you get one offer on one page.', hr: 'Dođem u kuću, prođemo primjer i izračun provizije s vašim brojkama i dobijete jednu ponudu na jednoj stranici.' },
    get: { en: 'A fixed price, a date and the terms in writing.', hr: 'Fiksnu cijenu, datum i uvjete u pisanom obliku.' } },
  { title: { en: 'Build and handover at the house', hr: 'Izrada i predaja u kući' },
    text: { en: 'First version within 10 working days of complete content, live within 30 days. At handover I place the QR codes, link the Google profile and we send a test inquiry together.', hr: 'Prva verzija u 10 radnih dana od kompletnog sadržaja, objava unutar 30 dana. Na predaji postavim QR kodove, povežem Google profil i zajedno pošaljemo probni upit.' },
    get: { en: 'A working site you have seen working, and the first year of care.', hr: 'Stranicu koju ste vidjeli kako radi i prvu godinu brige.' } },
];

// Other kinds of business: two fixed starting points, taken on when they fit the schedule.
export const PACKAGES = [
  {
    key: 'start',
    name: { en: 'Start', hr: 'Start' },
    kind: { en: 'One-page website', hr: 'Jednostranični web' },
    for: { en: 'For a trade or a single offer.', hr: 'Za obrt ili jednu ponudu.' },
    includes: [
      { en: 'One long page, designed for phones first', hr: 'Jedna duga stranica, dizajnirana prvo za mobitel' },
      { en: 'One language', hr: 'Jedan jezik' },
      { en: 'Enquiry form and map', hr: 'Obrazac za upit i karta' },
      { en: 'Google Business Profile set up', hr: 'Postavljanje Google profila tvrtke' },
    ],
  },
  {
    key: 'business',
    name: { en: 'Business', hr: 'Business' },
    kind: { en: 'Website up to 5 pages', hr: 'Web do 5 stranica' },
    for: { en: 'For producers and local businesses.', hr: 'Za proizvođače i lokalne tvrtke.' },
    includes: [
      { en: 'Up to five pages', hr: 'Do pet stranica' },
      { en: 'Two languages', hr: 'Dva jezika' },
      { en: 'Photo gallery and a price list', hr: 'Galerija fotografija i cjenik' },
      { en: 'Technical search setup', hr: 'Tehničke postavke za tražilice' },
    ],
  },
];

export const INCLUDED = [
  { icon: 'eye', en: 'An example of your own site before you pay anything', hr: 'Primjer vaše stranice prije bilo kakvog plaćanja' },
  { icon: 'gauge', en: 'Pages that load fast, even on a phone signal', hr: 'Stranice koje se brzo učitavaju i na mobilnom signalu' },
  { icon: 'check', en: 'Built and tested against WCAG 2.2 AA: contrast, keyboard, screen readers', hr: 'Izrađeno i testirano prema WCAG 2.2 AA: kontrast, tipkovnica, čitači ekrana' },
  { icon: 'website', en: 'Tested on phones and computers, in every language', hr: 'Testirano na mobitelima i računalima, na svakom jeziku' },
  { icon: 'shield', en: 'No cookies or trackers', hr: 'Bez kolačića i praćenja' },
  { icon: 'key', en: 'The domain, the code and the content are yours', hr: 'Domena, kod i sadržaj su vaši' },
];

const GUARANTEE = {
  en: 'If the first design isn’t right for you, I make a second one at no charge. If the second isn’t right either, I refund your deposit in full.',
  hr: 'Ako vam prvi dizajn ne odgovara, radim drugi bez naplate. Ako ne odgovara ni drugi, vraćam cijeli predujam.',
};
export { GUARANTEE };

// {{LIST}}, {{PILOT}}, {{RENEW_FULL}}, {{RENEW_LEAN}}, {{LANG}} and {{PILOT_RULE}} are filled in by faqText() in sections.mjs.
export const FAQ = [
  {
    q: { en: 'What does it cost?', hr: 'Koliko košta?' },
    a: {
      en: 'Villa Direct is {{LIST}}, with the first year of care included.{{PILOT_RULE}} A fourth language is {{LANG}}. Prices are final: the business is not VAT-registered.',
      hr: 'Villa Direct stoji {{LIST}}, s uključenom prvom godinom brige.{{PILOT_RULE}} Četvrti jezik stoji {{LANG}}. Cijene su konačne jer obrt nije u sustavu PDV-a.',
    },
  },
  {
    q: { en: 'Can I see how it would look first?', hr: 'Mogu li prvo vidjeti kako bi izgledala?' },
    a: {
      en: 'Yes. Before any money, I make an example of your own house from your public listing. It is private, and I delete it if you are not interested.',
      hr: 'Da. Prije bilo kakvog plaćanja napravim primjer vaše kuće prema vašem javnom oglasu. Primjer je privatan i brišem ga ako vas ne zanima.',
    },
  },
  {
    q: { en: 'Does it replace Booking.com or Airbnb?', hr: 'Zamjenjuje li stranica Booking ili Airbnb?' },
    a: {
      en: 'No. You keep the platforms. The site gives guests who search for your house by name, come back or were recommended a place to find you and ask you directly. I don’t promise bookings: we work out the commission sum together, with your own numbers.',
      hr: 'Ne. Platforme zadržavate. Stranica gostima koji vas traže po imenu kuće, vraćaju se ili su dobili preporuku daje mjesto gdje vas pronađu i pitaju izravno. Rezervacije ne obećavam: izračun provizije radimo zajedno, s vašim brojkama.',
    },
  },
  {
    q: { en: 'How long does it take?', hr: 'Koliko traje izrada?' },
    a: {
      en: 'The first version is ready within 10 working days of complete content: photos, prices and calendar links. The site is live within 30 days, and I hand it over at the house.',
      hr: 'Prva verzija gotova je u 10 radnih dana od kompletnog sadržaja: fotografija, cijena i poveznica kalendara. Stranica je uživo unutar 30 dana, a predajem je u vašoj kući.',
    },
  },
  {
    q: { en: 'What happens after the first year?', hr: 'Što nakon prve godine?' },
    a: {
      en: 'In October you get the season report and choose: full care at {{RENEW_FULL}} a year, lean care at {{RENEW_LEAN}} a year (the site keeps running, one price update a year, faults fixed), or a clean handover of every account. Nothing renews on its own.',
      hr: 'U listopadu dobijete izvještaj o sezoni i birate: punu brigu za {{RENEW_FULL}} godišnje, osnovnu brigu za {{RENEW_LEAN}} godišnje (stranica radi, jedno ažuriranje cijena godišnje, kvarovi se popravljaju) ili urednu predaju svih računa. Ništa se ne produljuje samo.',
    },
  },
  {
    q: { en: 'What if I don’t like the design?', hr: 'Što ako mi se dizajn ne svidi?' },
    a: GUARANTEE,
  },
  {
    q: { en: 'How does payment work?', hr: 'Kako se plaća?' },
    a: {
      en: 'Half before work starts, half before launch. The price is agreed in writing and does not change unless you add something new.',
      hr: 'Pola prije početka rada, pola prije objave. Cijena se dogovara pisano i ne mijenja se, osim ako ne dodate nešto novo.',
    },
  },
  {
    q: { en: 'Can guests pay online?', hr: 'Mogu li gosti platiti online?' },
    a: {
      en: 'Guests ask by form, phone or WhatsApp, and you confirm and take payment the way you do now. If you use booking software with its own booking engine, I embed it.',
      hr: 'Gosti pitaju obrascem, telefonom ili WhatsAppom, a vi potvrđujete i naplaćujete kao i dosad. Ako koristite program za rezervacije s vlastitim modulom za rezervaciju, ugradim ga.',
    },
  },
  {
    q: { en: 'Who owns the site?', hr: 'Čija je stranica?' },
    a: {
      en: 'You do. The domain, the hosting account and the code are in your name from the start.',
      hr: 'Vaša. Domena, račun za hosting i kod glase na vas od prvog dana.',
    },
  },
];
