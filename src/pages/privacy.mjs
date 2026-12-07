// Privacy notice. Have it checked before launch: this is a starting point, not legal advice.
import { pageHero } from '../lib/sections.mjs';
import { esc, legalLine } from '../lib/components.mjs';

export default function privacy(ctx) {
  const { t, config } = ctx;
  const L = config.legal;
  const formLine = config.web3formsKey
    ? t('Messages from the contact form are delivered to my mailbox by Web3Forms, a form delivery service that processes them on my behalf.', 'Poruke iz obrasca za kontakt u moj sandučić dostavlja Web3Forms, servis za dostavu obrazaca koji ih obrađuje u moje ime.')
    : t('The contact form does not send anything through this website: it opens your own email app with the message ready, and you decide whether to send it.', 'Obrazac za kontakt ne šalje ništa preko ove stranice: otvara vašu aplikaciju za e-poštu s pripremljenom porukom, a vi odlučujete hoćete li je poslati.');

  const sections = [
    [t('Who is responsible', 'Tko je odgovoran'),
      `<p>${t('This website belongs to', 'Ova stranica pripada obrtu')}: ${legalLine(ctx)}.</p>
       <p>${t('For anything about your personal data, write to', 'Za sve u vezi s vašim osobnim podacima pišite na')} <a href="mailto:${esc(config.email)}">${esc(config.email)}</a>.</p>`],
    [t('What this site collects', 'Što ova stranica prikuplja'),
      `<p>${config.cloudflareAnalytics
        ? t('No personal data, unless you get in touch. The site sets no cookies, and fonts and images come from this site itself.', 'Nikakve osobne podatke, osim ako mi se ne javite. Stranica ne postavlja kolačiće, a fontovi i slike dolaze sa same stranice.')
        : t('Nothing, unless you get in touch. The site sets no cookies, runs no analytics and loads nothing from other companies’ servers: fonts and images come from this site itself.', 'Ništa, osim ako mi se ne javite. Stranica ne postavlja kolačiće, ne koristi analitiku i ne učitava ništa sa servera drugih tvrtki: fontovi i slike dolaze sa same stranice.')}</p>
       ${config.cloudflareAnalytics ? `<p>${t('To see how many people visit and which pages they read, the site uses Cloudflare Web Analytics. It sets no cookies, does not use fingerprinting and does not follow you across sites; it records only anonymous page views, load times and the type of device. The basis is legitimate interest in keeping the site useful (GDPR, Article 6(1)(f)).', 'Kako bih znao koliko ljudi posjećuje stranicu i koje stranice čitaju, koristim Cloudflare Web Analytics. Ne postavlja kolačiće, ne koristi otisak preglednika i ne prati vas po drugim stranicama; bilježi samo anonimne preglede stranica, vrijeme učitavanja i vrstu uređaja. Osnova je legitimni interes da stranica bude korisna (GDPR, članak 6. stavak 1. točka (f)).')}</p>` : ''}
       <p>${t('If you close the language tip, your browser remembers that in its local storage. It never leaves your device.', 'Ako zatvorite prijedlog jezika, vaš preglednik to pamti u svojoj lokalnoj pohrani. Taj podatak nikad ne napušta vaš uređaj.')}</p>`],
    [t('When you contact me', 'Kada mi se javite'),
      `<p>${t('When you send the contact form or an email, I receive your name, your email address, the details you choose to give and your message. I use them only to reply and to prepare an offer, which is a step you ask for before a possible contract (GDPR, Article 6(1)(b)).', 'Kada pošaljete obrazac ili e-poruku, primam vaše ime, adresu e-pošte, podatke koje sami navedete i poruku. Koristim ih samo za odgovor i pripremu ponude, što je korak koji tražite prije mogućeg ugovora (GDPR, članak 6. stavak 1. točka (b)).')}</p>
       <p>${formLine}</p>`],
    [t('If I contacted you first', 'Ako sam vam se javio prvi'),
      `<p>${t('I found your business contact on your public website or in a public register. I use it for one business offer and at most two reminders, based on legitimate interest (GDPR Article 6(1)(f)). If you do not reply, I delete it after 90 days. Reply “no” and I will not contact you again.', 'Kontakt vaše tvrtke pronašao sam na vašoj javnoj stranici ili u javnom registru. Koristim ga za jednu poslovnu ponudu i najviše dva podsjetnika, na temelju legitimnog interesa (GDPR, članak 6. stavak 1. točka (f)). Ako ne odgovorite, podatke brišem nakon 90 dana. Odgovorite „ne” i više vam se neću javljati.')}</p>`],
    [t('How long I keep it', 'Koliko dugo čuvam podatke'),
      `<p>${t('If we do not end up working together, I delete your messages within 12 months. If we do, project records are kept for as long as Croatian accounting and tax law requires.', 'Ako ne budemo surađivali, vaše poruke brišem u roku od 12 mjeseci. Ako budemo, podatke o projektu čuvam onoliko dugo koliko to zahtijevaju hrvatski propisi o računovodstvu i porezima.')}</p>`],
    [t('Hosting', 'Hosting'),
      `<p>${(config.host ? t(`The site is served by ${ctx.pick(config.host)}. `, `Stranicu poslužuje ${ctx.pick(config.host)}. `) : '') + t('Like every web host, the company that serves this site records technical data such as IP addresses in short-lived server logs, to keep the site running and secure. I do not use these logs to identify anyone.', 'Kao i svaki hosting, tvrtka koja poslužuje ovu stranicu bilježi tehničke podatke poput IP adresa u kratkotrajne zapise poslužitelja, radi rada i sigurnosti stranice. Te zapise ne koristim za prepoznavanje posjetitelja.')}</p>`],
    [t('Your rights', 'Vaša prava'),
      `<p>${t('You can ask to see, correct or delete your data, to limit how it is used, to object, or to receive it in a portable form. Write to the address above and you will get an answer within a month. You can also complain to the Croatian data protection authority,', 'Možete zatražiti uvid u svoje podatke, njihov ispravak ili brisanje, ograničenje obrade, prigovor ili prijenos podataka. Pišite na adresu iznad i odgovor ćete dobiti u roku od mjesec dana. Pritužbu možete podnijeti i Agenciji za zaštitu osobnih podataka,')} <a href="https://azop.hr" target="_blank" rel="noopener">AZOP</a>.</p>`],
  ];

  const body = `
${pageHero(ctx, {
    title: t('Privacy', 'Privatnost'),
    lead: t('Short version: no cookies, no tracking of individuals, and your messages are used only to reply to you.', 'Ukratko: bez kolačića, bez praćenja pojedinaca, a vaše poruke koriste se samo za odgovor.'),
    lionMark: false,
    className: 'page-hero--compact',
  })}
<section class="section legal">
  <div class="wrap legal__inner">
    <p class="legal__date">${t('Last updated: 7 December 2026', 'Zadnja izmjena: 7. prosinca 2026.')}</p>
    ${sections.map(([h, b]) => `<section class="legal__section"><h2 class="legal__title">${h}</h2>${b}</section>`).join('')}
  </div>
</section>`;

  return {
    title: t('Privacy | Matelion Studio', 'Privatnost | Matelion Studio'),
    description: t('How Matelion Studio handles personal data: no cookies, anonymous visit counts, and messages used only to reply.', 'Kako Matelion Studio postupa s osobnim podacima: bez kolačića, anonimna statistika posjeta, poruke samo za odgovor.'),
    body,
    bodyClass: 'page-privacy',
  };
}
