// Contact page with the project form.
import { icon } from '../lib/icons.mjs';
import { emailCopy, availability, esc, btn } from '../lib/components.mjs';
import { pageHero, faqList, pkgPrice, villaPrice, pilotActive } from '../lib/sections.mjs';
import { PACKAGES, FAQ, VILLA_DIRECT } from '../data/offer.mjs';

export default function contact(ctx) {
  const { t, config } = ctx;
  const needs = [
    ['Website for a holiday home', t('Site for a holiday home', 'Stranica za kuću za odmor')],
    ['An example of my house', t('An example of my house', 'Primjer moje kuće')],
    ['Calendar linked to Booking or Airbnb', t('Calendar linked to Booking or Airbnb', 'Kalendar povezan s Bookingom ili Airbnbom')],
    ['QR guest guide', t('QR guest guide', 'QR vodič za goste')],
    ['Google profile', t('Google profile', 'Google profil')],
    ['Care for an existing site', t('Care for my existing site', 'Briga o postojećoj stranici')],
    ['Other kind of business', t('Other kind of business', 'Druga djelatnost')],
    ['Not sure yet', t('Not sure yet', 'Još ne znam')],
  ];
  const timeline = [
    ['As soon as possible', t('As soon as possible', 'Što prije')],
    ['In 1 to 2 months', t('In 1 to 2 months', 'Za 1 do 2 mjeseca')],
    ['Before next season', t('Before next season', 'Prije iduće sezone')],
    ['Before 31 May', t('Live before 31 May', 'Uživo prije 31. svibnja')],
    ['Just exploring', t('Just exploring', 'Samo se raspitujem')],
  ];
  const next = [
    [t('I reply within one working day', 'Odgovaram u roku od jednog radnog dana'), t('With a few questions about your house and last season: who your guests are and how they find you.', 'S nekoliko pitanja o kući i prošloj sezoni: tko su vam gosti i kako vas pronalaze.')],
    [t('An example of your own house', 'Primjer vaše kuće'), t('If a site makes sense for you, I make an example from your public listing. Free and private, deleted if you are not interested.', 'Ako stranica ima smisla za vas, napravim primjer prema vašem javnom oglasu. Besplatno i privatno, brišem ga ako vas ne zanima.')],
    [t('A visit and one offer', 'Posjet i jedna ponuda'), t('At your house, with a fixed price, a date and the terms in writing. You decide in your own time.', 'U vašoj kući, s fiksnom cijenom, datumom i uvjetima u pisanom obliku. Odlučujete kad vama odgovara.')],
  ];
  const phone = config.phone ? `<li>${icon('phone', { size: 20 })}<a href="tel:${config.phone.replace(/\s+/g, '')}">${esc(config.phone)}</a></li>` : '';
  const wa = config.whatsapp ? `<li>${icon('chat', { size: 20 })}<a href="https://wa.me/${config.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>` : '';
  const vb = config.viber ? `<li>${icon('chat', { size: 20 })}<a href="viber://chat?number=${encodeURIComponent(config.viber)}">Viber</a></li>` : '';
  // Quick buttons above the form: a message is often easier than a form on a phone.
  const quick = [
    config.whatsapp ? btn({ href: `https://wa.me/${config.whatsapp}`, label: 'WhatsApp', variant: 'cyan', iconName: 'chat', external: true }) : '',
    config.viber ? btn({ href: `viber://chat?number=${encodeURIComponent(config.viber)}`, label: 'Viber', variant: 'ghost', iconName: 'chat' }) : '',
    config.phone ? btn({ href: `tel:${config.phone.replace(/\s+/g, '')}`, label: t('Call ', 'Nazovite ') + esc(config.phone), variant: 'ghost', iconName: 'phone' }) : '',
  ].filter(Boolean).join('');

  const body = `
${pageHero(ctx, {
    title: t('Ask about your house', 'Pitajte za svoju kuću'),
    lead: t('The name of your house or a link to its listing is enough to start. Use the form below, call, or send a message on WhatsApp or Viber.', 'Za početak je dovoljno ime kuće ili poveznica na oglas. Ispunite obrazac ispod, nazovite ili pošaljite poruku na WhatsApp ili Viber.'),
    extra: availability(ctx, { className: 'availability--hero' }) + (quick ? `<div class="quick-contact">${quick}</div>` : ''),
    lionMark: false,
    className: 'page-hero--compact',
  })}

<section class="section contact" id="form" aria-label="${t('Contact form', 'Obrazac za kontakt')}">
  <div class="wrap contact__grid">
    <form class="form" data-contact-form novalidate
      data-key="${esc(config.web3formsKey)}" data-email="${esc(config.email)}" data-lang="${ctx.lang}"
      data-msg-required="${t('Please fill in this field.', 'Molim ispunite ovo polje.')}"
      data-msg-email="${t('Please enter an email address like name@example.com.', 'Upišite adresu e-pošte, npr. ime@primjer.hr.')}"
      data-msg-short="${t('A few more words would help: at least 20 characters.', 'Još nekoliko riječi bi pomoglo: barem 20 znakova.')}"
      data-msg-sending="${t('Sending…', 'Šaljem…')}"
      data-msg-sent="${t('Thank you, your message has been sent. You will get a reply within one working day.', 'Hvala, poruka je poslana. Odgovor stiže u roku od jednog radnog dana.')}"
      data-msg-mailto="${t(`Your email app should now open with the message ready to send. If it does not, write to ${esc(config.email)}.`, `Sada bi se trebala otvoriti vaša aplikacija za e-poštu s pripremljenom porukom. Ako se ne otvori, pišite na ${esc(config.email)}.`)}"
      data-msg-error="${t('The message could not be sent. Please try again in a minute, or write to the email address on this page.', 'Poruka nije poslana. Pokušajte ponovno za minutu ili pišite na adresu e-pošte s ove stranice.')}"
      data-msg-wait="${t('Please wait a few seconds before sending again.', 'Pričekajte nekoliko sekundi prije ponovnog slanja.')}">
      <span class="anchor" id="package-villa"></span><span class="anchor" id="package-start"></span><span class="anchor" id="package-business"></span>
      <h2 class="form__title">${t('About your house', 'O vašoj kući')}</h2>
      <div class="form__row">
        <div class="field">
          <label for="f-name">${t('Your name', 'Ime i prezime')}</label>
          <input id="f-name" name="name" type="text" autocomplete="name" required maxlength="120">
          <p class="field__error" id="f-name-error" hidden></p>
        </div>
        <div class="field">
          <label for="f-email">${t('Email', 'E-pošta')}</label>
          <input id="f-email" name="email" type="email" autocomplete="email" required maxlength="160">
          <p class="field__error" id="f-email-error" hidden></p>
        </div>
      </div>
      <div class="field">
        <label for="f-phone">${t('Phone, WhatsApp or Viber', 'Telefon, WhatsApp ili Viber')} <span class="field__optional">${t('optional', 'nije obavezno')}</span></label>
        <input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="40">
      </div>
      <div class="field">
        <label for="f-business">${t('House name, listing or current website', 'Ime kuće, oglas ili postojeća stranica')} <span class="field__optional">${t('optional', 'nije obavezno')}</span></label>
        <input id="f-business" name="business" type="text" autocomplete="organization" maxlength="200">
      </div>
      <fieldset class="field">
        <legend>${t('What do you need?', 'Što vam treba?')} <span class="field__optional">${t('pick any', 'odaberite bilo što')}</span></legend>
        <div class="checks">
          ${needs.map(([v, l], n) => `<label class="check-chip"><input type="checkbox" name="needs" value="${v}" id="f-need-${n}"><span>${l}</span></label>`).join('')}
        </div>
      </fieldset>
      <div class="form__row">
        <div class="field">
          <label for="f-package">${t('Offer', 'Ponuda')}</label>
          <select id="f-package" name="package">
            <option value="">${t('Not sure yet', 'Još ne znam')}</option>
            <option value="villa">${VILLA_DIRECT.name}, ${villaPrice(ctx)}${pilotActive(config) ? t(' (pilot)', ' (pilot)') : ''}</option>
            ${PACKAGES.map((p) => `<option value="${p.key}">${ctx.t('Other business', 'Druga djelatnost')}: ${ctx.pick(p.name)}, ${ctx.t('from', 'od')} ${pkgPrice(ctx, p.key)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="f-timeline">${t('When do you need it?', 'Kada vam treba?')}</label>
          <select id="f-timeline" name="timeline">
            ${timeline.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="field">
        <label for="f-message">${t('About the house', 'O kući')}</label>
        <textarea id="f-message" name="message" rows="6" required maxlength="4000" aria-describedby="f-message-hint" placeholder="${t('For example: a house with three apartments in Medulin, on Booking and Airbnb, many German guests who come back.', 'Na primjer: kuća s tri apartmana u Medulinu, na Bookingu i Airbnbu, puno gostiju iz Njemačke koji se vraćaju.')}"></textarea>
        <p class="field__hint" id="f-message-hint">${t('Where the house is, how many units, where guests book now and what you would like the site to do.', 'Gdje je kuća, koliko jedinica, gdje gosti sada rezerviraju i što biste htjeli da stranica radi.')}</p>
        <p class="field__error" id="f-message-error" hidden></p>
      </div>
      <fieldset class="field field--inline">
        <legend>${t('Reply in', 'Odgovor na')}</legend>
        <label class="radio"><input type="radio" name="reply_language" value="English" id="f-reply-en"${ctx.lang === 'en' ? ' checked' : ''}><span>English</span></label>
        <label class="radio"><input type="radio" name="reply_language" value="Hrvatski" id="f-reply-hr"${ctx.lang === 'hr' ? ' checked' : ''}><span>Hrvatski</span></label>
      </fieldset>
      <div class="hp" aria-hidden="true">
        <label for="f-website">${t('Leave this field empty', 'Ostavite ovo polje prazno')}</label>
        <input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>
      <p class="form__privacy">${t('Your details are used only to reply to you and to prepare an offer.', 'Vaše podatke koristim samo za odgovor i pripremu ponude.')} <a href="${ctx.url('privacy')}">${t('Privacy', 'Privatnost')}</a></p>
      <div class="form__submit">
        <button class="btn btn--primary btn--lg" type="submit" data-submit><span>${t('Send message', 'Pošaljite poruku')}</span></button>
        <p class="form__status" role="status" aria-live="polite" data-form-status></p>
      </div>
    </form>

    <aside class="contact__aside">
      <div class="contact-card">
        <h2 class="contact-card__title">${t('Other ways to reach me', 'Ostali kontakti')}</h2>
        <ul class="contact-card__list">
          ${config.email ? `<li>${icon('mail', { size: 20 })}${emailCopy(ctx)}</li>` : ''}
          ${phone}${wa}${vb}
          <li>${icon('pin', { size: 20 })}<span>${ctx.pick(config.city)}</span></li>
          <li>${icon('clock', { size: 20 })}<span>${ctx.pick(config.replyTime)}</span></li>
        </ul>
        ${config.bookingUrl ? `<p class="contact-card__book">${btn({ href: config.bookingUrl, label: t('Pick a time for the call', 'Odaberite termin za razgovor'), variant: 'outline', external: true })}</p>` : ''}
      </div>
      <div class="next-steps">
        <h2 class="next-steps__title">${t('What happens next', 'Što slijedi')}</h2>
        <ol class="next-steps__list">${next.map(([h, x]) => `<li><h3>${h}</h3><p>${x}</p></li>`).join('')}</ol>
      </div>
    </aside>
  </div>
</section>

<section class="section section--mist" aria-labelledby="cfaq-title">
  <div class="wrap faq-layout">
    <div class="faq-layout__head"><h2 class="h2" id="cfaq-title">${t('Before you write', 'Prije nego što pišete')}</h2></div>
    ${faqList(ctx, [FAQ[0], FAQ[1], FAQ[2], FAQ[3]])}
  </div>
</section>`;

  return {
    title: t('Ask about a website for your holiday home | Matelion Studio', 'Upit za stranicu vaše kuće za odmor | Matelion Studio'),
    description: t('Send the name of your holiday home or a link to its listing. Reply within one working day, and an example of your own site if it makes sense.', 'Pošaljite ime kuće za odmor ili poveznicu na oglas. Odgovor u roku od jednog radnog dana i primjer vaše stranice ako ima smisla.'),
    body,
    bodyClass: 'page-contact',
  };
}
