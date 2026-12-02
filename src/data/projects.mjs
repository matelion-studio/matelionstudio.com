// Case studies. Every fact here comes from the project's own README and tests.
// Concept projects are labelled as such on every page that shows them.
//
// Client quote: when a client gives you one or two sentences, fill in `quote`
// and it appears on the case study, e.g.
//   quote: { name: 'Ana Horvat', role: { en: 'Owner', hr: 'Vlasnica' },
//            text: { en: 'English words…', hr: 'Hrvatske riječi…' } },
// Use real words from a real person, with their permission.

export const PROJECTS = [
  {
    key: 'villa',
    slug: 'villa-istra-kamenjak',
    name: 'Villa Istra Kamenjak',
    concept: false,
    quote: null,
    year: 2026,
    panel: 'royal',
    live: 'https://matelion-studio.github.io/villa-istra-kamenjak/',
    liveLabel: 'Villa Istra Kamenjak',
    languages: ['EN', 'DE'],
    type: { en: 'Holiday apartments, Premantura', hr: 'Apartmani za odmor, Premantura' },
    short: {
      en: 'Five pages in English and German, a gallery for every apartment and an availability calendar that adds up the price before the guest sends an enquiry.',
      hr: 'Pet stranica na engleskom i njemačkom, galerija za svaki apartman i kalendar dostupnosti koji izračuna cijenu prije nego što gost pošalje upit.',
    },
    intro: {
      en: 'An English and German website for an apartment house near Cape Kamenjak, built so guests can see the place, check their dates and send an enquiry without leaving the page.',
      hr: 'Stranica na engleskom i njemačkom za kuću s apartmanima blizu rta Kamenjak, napravljena tako da gost vidi smještaj, provjeri svoje datume i pošalje upit bez napuštanja stranice.',
    },
    brief: {
      en: 'Four apartments, each with its own character, seasons and minimum stay. Guests needed to see the rooms, understand the price for their dates and get in touch in their own language. The owner needed to change prices and booked dates without calling a developer.',
      hr: 'Četiri apartmana, svaki sa svojim karakterom, sezonama i minimalnim boravkom. Gosti su trebali vidjeti sobe, razumjeti cijenu za svoje datume i javiti se na svom jeziku. Vlasnik je trebao sam mijenjati cijene i zauzete datume, bez zvanja programera.',
    },
    services: { en: ['Design', 'Development', 'English and German', 'Search setup'], hr: ['Dizajn', 'Izrada', 'Engleski i njemački', 'Postavke za tražilice'] },
    shots: {
      desktop: { en: 'villa-home-desktop-en', hr: 'villa-home-desktop-de' },
      phone: { en: 'villa-home-mobile-en', hr: 'villa-apartment-mobile-de' },
    },
    alt: {
      desktop: {
        en: 'Villa Istra Kamenjak home page on a laptop: the stone house and garden, the title Kamenjak and buttons to view the apartments.',
        hr: 'Njemačka verzija početne stranice Ville Istra Kamenjak na laptopu: kuća s vrtom, naslov Kamenjak i gumbi za pregled apartmana.',
      },
      phone: {
        en: 'The same home page on a phone.',
        hr: 'Stranica apartmana Barok na mobitelu, na njemačkom.',
      },
    },
    features: [
      { en: ['A calendar that does the maths', 'Pick arrival and departure and the site shows the price per night, the season and the total. Booked nights are crossed out and the minimum stay is enforced for each season.'],
        hr: ['Kalendar koji sam računa', 'Gost odabere dolazak i odlazak, a stranica pokaže cijenu po noći, sezonu i ukupan iznos. Zauzete noći su prekrižene, a minimalni boravak poštuje se za svaku sezonu.'] },
      { en: ['English or German in one tap', 'Every page has a German twin, linked from the menu, with its own address that can be shared with guests from Germany and Austria.'],
        hr: ['Engleski ili njemački jednim dodirom', 'Svaka stranica ima njemačku inačicu, dostupnu iz izbornika, s vlastitom adresom koja se može poslati gostima iz Njemačke i Austrije.'] },
      { en: ['A gallery for every apartment', 'Photo galleries that work with touch, mouse and keyboard, with every photo served at the right size for the screen.'],
        hr: ['Galerija za svaki apartman', 'Galerije fotografija koje rade prstom, mišem i tipkovnicom, sa svakom fotografijom u pravoj veličini za ekran.'] },
      { en: ['One settings file for the owner', 'Prices, seasons, minimum stays and booked dates live in one commented file. Enquiries arrive by email in English, with the guest’s language noted.'],
        hr: ['Jedna datoteka s postavkama', 'Cijene, sezone, minimalni boravci i zauzeti datumi nalaze se u jednoj datoteci s komentarima. Upiti stižu e-poštom na engleskom, uz napomenu na kojem je jeziku gost pisao.'] },
      { en: ['Spam protection without puzzles', 'A hidden trap field, a timing check and a short pause between messages. Guests are never asked to click traffic lights.'],
        hr: ['Zaštita od spama bez zagonetki', 'Skriveno polje-zamka, provjera vremena i kratka pauza između poruka. Gosti nikad ne moraju klikati semafore.'] },
      { en: ['No monthly costs', 'Static files with no database and no plugins, hosted for free on GitHub Pages, Netlify or Cloudflare Pages.'],
        hr: ['Bez mjesečnih troškova', 'Statične datoteke bez baze podataka i dodataka, besplatno na GitHub Pagesu, Netlifyju ili Cloudflare Pagesu.'] },
    ],
    gallery: [
      { img: 'villa-calendar-desktop', kind: 'd', crop: true,
        caption: { en: 'The calendar shows the season, the price per night and the total before the guest writes.', hr: 'Kalendar pokazuje sezonu, cijenu po noći i ukupan iznos prije nego što gost napiše upit.' } },
      { img: 'villa-calendar-mobile', kind: 'm',
        caption: { en: 'On a phone, dates and price stay on one screen.', hr: 'Na mobitelu datumi i cijena stanu na jedan ekran.' } },
      { img: 'villa-apartment-desktop', kind: 'd',
        caption: { en: 'Each apartment opens with its own gallery.', hr: 'Svaki apartman otvara se vlastitom galerijom.' } },
    ],
    metrics: [
      { value: '100', label: { en: 'Lighthouse accessibility', hr: 'Lighthouse pristupačnost' } },
      { value: '100', label: { en: 'Lighthouse best practices', hr: 'Lighthouse najbolje prakse' } },
      { value: '233 KB', label: { en: 'Home page on first visit', hr: 'Početna stranica pri prvom posjetu' } },
      { value: '96', label: { en: 'Automated checks passing', hr: 'Automatiziranih provjera prolazi' } },
    ],
    metricsNote: {
      en: 'Lighthouse 12.8.2, default mobile simulation, median of three runs on the preview site, 23 October 2026. Performance scored 87.',
      hr: 'Lighthouse 12.8.2, zadana mobilna simulacija, medijan tri mjerenja na probnoj stranici, 23. listopada 2026. Performanse: 87.',
    },
    tech: { en: 'HTML, CSS and JavaScript. No framework, no build step, no cookies.', hr: 'HTML, CSS i JavaScript. Bez frameworka, bez build koraka, bez kolačića.' },
  },
  {
    key: 'crvenica',
    slug: 'crvenica',
    name: 'Crvenica',
    concept: true,
    quote: null,
    year: 2026,
    panel: 'mist',
    live: '', // add the live address once the site is online again
    liveLabel: 'Crvenica',
    languages: ['HR', 'EN'],
    type: { en: 'Olive oil shop, Istria', hr: 'Webshop za maslinovo ulje, Istra' },
    short: {
      en: 'A one-page shop for a family olive farm. The order form works like an invoice, and every claim about the oil follows EU rules.',
      hr: 'Jednostranični webshop za obiteljski maslinik. Obrazac za narudžbu radi kao račun, a svaka tvrdnja o ulju poštuje pravila EU.',
    },
    intro: {
      en: 'A concept site for a family olive farm in Istria: one calm page that explains the oil the way a producer would, and takes orders without a webshop subscription.',
      hr: 'Konceptna stranica za obiteljski maslinik u Istri: jedna mirna stranica koja ulje objašnjava onako kako bi to učinio proizvođač i prima narudžbe bez pretplate na webshop.',
    },
    conceptNote: {
      en: 'Concept project. The brand, the family, the contact details and the lab values are invented, to show what a small producer’s site can look like.',
      hr: 'Konceptni projekt. Brend, obitelj, kontakt podaci i laboratorijske vrijednosti izmišljeni su, kako bi se pokazalo kako može izgledati stranica malog proizvođača.',
    },
    brief: {
      en: 'Small producers sell at the farm gate, by phone and by word of mouth. A site has to tell the story of the grove, show what the lab report says, make prices easy to compare and turn interest into an order, in Croatian and English.',
      hr: 'Mali proizvođači prodaju na kućnom pragu, telefonom i preporukom. Stranica treba ispričati priču maslinika, pokazati što kaže laboratorijski nalaz, olakšati usporedbu cijena i pretvoriti interes u narudžbu, na hrvatskom i engleskom.',
    },
    services: { en: ['Design', 'Illustration', 'Development', 'Croatian and English'], hr: ['Dizajn', 'Ilustracije', 'Izrada', 'Hrvatski i engleski'] },
    shots: {
      desktop: { en: 'crvenica-home-desktop-en', hr: 'crvenica-home-desktop-hr' },
      phone: { en: 'crvenica-pricing-mobile-en', hr: 'crvenica-home-mobile-hr' },
    },
    alt: {
      desktop: {
        en: 'Crvenica home page on a laptop: the headline “Oil from red earth”, an illustrated olive grove and a bottle.',
        hr: 'Početna stranica Crvenice na laptopu: naslov „Ulje s crvene zemlje”, ilustrirani maslinik i boca.',
      },
      phone: {
        en: 'Crvenica price list on a phone, in English.',
        hr: 'Početna stranica Crvenice na mobitelu.',
      },
    },
    features: [
      { en: ['An order form that feels like an invoice', 'Pick a package, set the quantity, choose delivery or pickup and watch the total update, including free delivery above a set amount.'],
        hr: ['Narudžba koja izgleda kao račun', 'Kupac odabere paket, količinu te dostavu ili preuzimanje i gleda kako se ukupan iznos mijenja, uključujući besplatnu dostavu iznad određenog iznosa.'] },
      { en: ['Prices that explain themselves', 'Each package shows the price per litre and the saving against small bottles, worked out from two numbers the owner sets.'],
        hr: ['Cijene koje se same objašnjavaju', 'Svaki paket pokazuje cijenu po litri i uštedu u odnosu na male boce, izračunatu iz dva broja koja upisuje vlasnik.'] },
      { en: ['Lab results anyone can read', 'Acidity, peroxide value and polyphenols shown as simple bars, next to a calendar of the year in the grove.'],
        hr: ['Laboratorijski nalaz razumljiv svima', 'Kiselost, peroksidni broj i polifenoli prikazani kao jednostavni stupci, uz kalendar godine u masliniku.'] },
      { en: ['Wording that respects EU rules', 'No “organic” without a certificate, “cold pressed” only where the law allows it, and no health claims without proof.'],
        hr: ['Tekstovi usklađeni s pravilima EU', 'Nema oznake „ekološki” bez certifikata, „hladno prešano” samo gdje to zakon dopušta i nema zdravstvenih tvrdnji bez dokaza.'] },
      { en: ['Croatian or English in one click', 'The choice is remembered, and links with ?lang=en can go straight to customers abroad.'],
        hr: ['Hrvatski ili engleski jednim klikom', 'Odabir se pamti, a poveznice s ?lang=en mogu ići ravno kupcima u inozemstvu.'] },
      { en: ['Private by design', 'Fonts served from the site itself, no analytics and no cookies. The only thing stored is the language choice.'],
        hr: ['Privatnost od prvog dana', 'Fontovi sa samog weba, bez analitike i bez kolačića. Pamti se samo odabrani jezik.'] },
    ],
    gallery: [
      { img: 'crvenica-order-desktop', kind: 'd', crop: true,
        caption: { en: 'The order summary updates as the customer chooses.', hr: 'Sažetak narudžbe mijenja se dok kupac bira.' } },
      { img: 'crvenica-order-mobile', kind: 'm',
        caption: { en: 'The same form on a phone, with the total always in view.', hr: 'Isti obrazac na mobitelu, s ukupnim iznosom uvijek na vidiku.' } },
      { img: 'crvenica-oil-desktop', kind: 'd', crop: true,
        caption: { en: 'Lab values as bars, next to taste and varieties.', hr: 'Laboratorijske vrijednosti kao stupci, uz okus i sorte.' } },
    ],
    metrics: [
      { value: '98', label: { en: 'Lighthouse performance', hr: 'Lighthouse performanse' } },
      { value: '100', label: { en: 'Lighthouse accessibility', hr: 'Lighthouse pristupačnost' } },
      { value: '179 KB', label: { en: 'Whole page, 11 requests', hr: 'Cijela stranica, 11 zahtjeva' } },
      { value: '155', label: { en: 'Automated checks passing', hr: 'Automatiziranih provjera prolazi' } },
    ],
    metricsNote: {
      en: 'Lighthouse 12.8.2, default mobile simulation, median of three runs on the demo site, 23 October 2026. Best practices scored 100.',
      hr: 'Lighthouse 12.8.2, zadana mobilna simulacija, medijan tri mjerenja na demo stranici, 23. listopada 2026. Najbolje prakse: 100.',
    },
    tech: { en: 'HTML, CSS and JavaScript, with self-hosted fonts and illustrations drawn for the project.', hr: 'HTML, CSS i JavaScript, s fontovima na vlastitom serveru i ilustracijama nacrtanima za projekt.' },
  },
  {
    key: 'barber',
    slug: 'ridgeback-barber-co',
    name: 'Ridgeback Barber Co.',
    concept: true,
    quote: null,
    year: 2026,
    panel: 'ink',
    live: '',
    liveLabel: 'Ridgeback Barber Co.',
    languages: ['EN'],
    package: 'start',
    type: { en: 'Barbershop, Pittsburgh', hr: 'Brijačnica, Pittsburgh (SAD)' },
    short: {
      en: 'The Start package, our smallest: one page with a clear price list, the opening hours and an appointment request in four steps.',
      hr: 'Paket Start, naš najjeftiniji: jedna stranica s jasnim cjenikom, radnim vremenom i zahtjevom za termin u četiri koraka.',
    },
    intro: {
      en: 'A concept for a neighbourhood barbershop in the US, built in the scope of the Start package, our smallest: one page, one language, a request form and a map.',
      hr: 'Koncept stranice za kvartovsku brijačnicu u SAD-u, izrađen u opsegu paketa Start, našeg najjeftinijeg: jedna stranica, jedan jezik, obrazac za upit i karta.',
    },
    conceptNote: {
      en: 'Concept project. The shop, the barbers, the prices, the ratings and the contact details are invented. Photos: Unsplash.',
      hr: 'Konceptni projekt. Brijačnica, brijači, cijene, ocjene i kontakt podaci su izmišljeni. Fotografije: Unsplash.',
    },
    brief: {
      en: 'People choose a barber on their phone, often minutes before they go. They want three answers fast: what a cut costs, whether the shop is open now and how to get a chair. Most barbershop sites hide the prices or send people to a booking app.',
      hr: 'Ljudi biraju brijača na mobitelu, često nekoliko minuta prije nego što krenu. Žele brzo tri odgovora: koliko košta šišanje, radi li brijačnica sada i kako doći na red. Većina stranica brijačnica skriva cijene ili šalje ljude u aplikaciju za rezervacije.',
    },
    services: { en: ['Design', 'Development', 'Appointment request', 'Search basics'], hr: ['Dizajn', 'Izrada', 'Zahtjev za termin', 'Osnove za tražilice'] },
    shots: {
      desktop: { en: 'barber-home-desktop', hr: 'barber-home-desktop' },
      phone: { en: 'barber-home-mobile', hr: 'barber-home-mobile' },
    },
    alt: {
      desktop: {
        en: 'Ridgeback Barber Co. home page on a laptop: the headline “Sharp cuts. Hot towels. No guesswork.”, a barber chair against a brick wall and an open/closed sign.',
        hr: 'Početna stranica Ridgeback Barber Co. na laptopu: naslov „Sharp cuts. Hot towels. No guesswork.”, brijačka stolica uz zid od opeke i oznaka otvoreno/zatvoreno.',
      },
      phone: {
        en: 'The same page on a phone, with the appointment button fixed at the bottom.',
        hr: 'Ista stranica na mobitelu, s gumbom za termin pri dnu ekrana.',
      },
    },
    features: [
      { en: ['Prices on a board', 'Every service with its price and length, set like the board on the shop wall, with dotted leaders.'],
        hr: ['Cijene kao na ploči', 'Svaka usluga s cijenom i trajanjem, složena kao ploča na zidu brijačnice, s točkastim vodilicama.'] },
      { en: ['Open or closed, at a glance', 'The sign by the photo shows whether the shop is open now and when it opens next.'],
        hr: ['Otvoreno ili zatvoreno, na prvi pogled', 'Oznaka uz fotografiju pokazuje radi li brijačnica sada i kad se sljedeći put otvara.'] },
      { en: ['An appointment request in four steps', 'Service, barber, a day and a time within the opening hours, then contact details. The shop confirms by text.'],
        hr: ['Zahtjev za termin u četiri koraka', 'Usluga, brijač, dan i vrijeme unutar radnog vremena, pa podaci za kontakt. Brijačnica potvrđuje porukom.'] },
      { en: ['Each barber’s days off', 'The calendar greys out the days a chosen barber does not work.'],
        hr: ['Slobodni dani svakog brijača', 'Kalendar zasivi dane kad odabrani brijač ne radi.'] },
      { en: ['Built for every customer', 'Built against WCAG 2.2 AA, the accessibility standard US businesses are expected to meet.'],
        hr: ['Za svakog kupca', 'Izrađeno prema WCAG 2.2 AA, standardu pristupačnosti koji se očekuje od tvrtki u SAD-u.'] },
      { en: ['Structured for Google', 'Marked up as a barbershop with its address and opening hours, so search engines understand it.'],
        hr: ['Strukturirano za Google', 'Označeno kao brijačnica s adresom i radnim vremenom, kako bi je tražilice razumjele.'] },
    ],
    gallery: [
      { img: 'barber-prices-desktop', kind: 'd',
        caption: { en: 'Prices and times for every service, nothing hidden.', hr: 'Cijene i trajanje svake usluge, ništa skriveno.' } },
      { img: 'barber-prices-mobile', kind: 'm',
        caption: { en: 'The same board on a phone.', hr: 'Ista ploča na mobitelu.' } },
      { img: 'barber-book-desktop', kind: 'd',
        caption: { en: 'Only times when the barber is in and the service fits before closing.', hr: 'Samo termini kad brijač radi i kad usluga stane prije zatvaranja.' } },
    ],
    metrics: [
      { value: '1', label: { en: 'Page, in the Start package', hr: 'Stranica, u paketu Start' } },
      { value: '4', label: { en: 'Steps to request a time', hr: 'Koraka do zahtjeva za termin' } },
      { value: '0', label: { en: 'Cookies and trackers', hr: 'Kolačića i alata za praćenje' } },
    ],
    metricsNote: null,
    tech: { en: 'HTML, CSS and JavaScript. Prices, opening hours and barbers live in one settings section.', hr: 'HTML, CSS i JavaScript. Cijene, radno vrijeme i brijači nalaze se u jednom dijelu s postavkama.' },
  },
];

export const projectByKey = Object.fromEntries(PROJECTS.map((p) => [p.key, p]));
