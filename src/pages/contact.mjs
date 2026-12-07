// Contact page with the project form.
import { icon } from '../lib/icons.mjs';
import { emailCopy, availability, esc, btn } from '../lib/components.mjs';
import { pageHero, faqList, pkgPrice } from '../lib/sections.mjs';
import { PACKAGES, FAQ } from '../data/offer.mjs';

export default function contact(ctx) {
  const { t, config } = ctx;
  const needs = [
    ['Website', t('Website', 'Web stranica')],
    ['Multilingual site', t('Several languages', 'Više jezika')],
    ['Booking calendar', t('Booking calendar', 'Kalendar rezervacija')],
    ['Order form or shop', t('Order form or shop', 'Narudžbe ili webshop')],
    ['SEO and Google', t('Search and Google', 'Tražilice i Google')],
    ['Copywriting or translation', t('Texts or translation', 'Tekstovi ili prijevod')],
    ['Web app', t('Web app', 'Web aplikacija')],
    ['Not sure yet', t('Not sure yet', 'Još ne znam')],
  ];
  const timeline = [
    ['As soon as possible', t('As soon as possible', 'Što prije')],
    ['In 1 to 2 months', t('In 1 to 2 months', 'Za 1 do 2 mjeseca')],
    ['Before next season', t('Before next season', 'Prije iduće sezone')],
    ['Just exploring', t('Just exploring', 'Samo se raspitujem')],
  ];
  const next = [
    [t('I reply within one working day', 'Odgovaram u roku od jednog radnog dana'), t('In writing, with a few questions about your business, your customers and what the site has to do.', 'Pisano, s nekoliko pitanja o vašem poslu, kupcima i tome što stranica mora raditi.')],
    [t('A short call only if you want one', 'Kratki poziv samo ako ga želite'), t('Most projects are agreed entirely in writing. If you prefer to talk, we find a time.', 'Većina projekata dogovori se pisano. Ako vam je draže razgovarati, nađemo termin.')],
    [t('You get three options with a fixed price', 'Dobivate tri opcije s fiksnom cijenom'), t('In writing, within two working days. No obligation.', 'U pisanom obliku, u roku od dva radna dana. Bez obveze.')],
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
    title: t('Start a project', 'Pokrenite projekt'),
    lead: t('Tell me about your business and what the website should do. A few lines are enough to start: use the form below, or send a message on WhatsApp or Viber.', 'Recite mi nešto o svom poslu i o tome što stranica treba raditi. Za početak je dovoljno nekoliko rečenica: ispunite obrazac ispod ili pošaljite poruku na WhatsApp ili Viber.'),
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
      <span class="anchor" id="package-start"></span><span class="anchor" id="package-business"></span><span class="anchor" id="package-premium"></span>
      <h2 class="form__title">${t('Project details', 'Podaci o projektu')}</h2>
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
        <label for="f-business">${t('Business or current website', 'Tvrtka ili postojeća stranica')} <span class="field__optional">${t('optional', 'nije obavezno')}</span></label>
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
          <label for="f-package">${t('Package', 'Paket')}</label>
          <select id="f-package" name="package">
            <option value="">${t('Not sure yet', 'Još ne znam')}</option>
            ${PACKAGES.map((p) => `<option value="${p.key}">${ctx.pick(p.name)}, ${ctx.t('from', 'od')} ${pkgPrice(ctx, p.key)}</option>`).join('')}
            <option value="custom">${t('Web app or something bigger', 'Web aplikacija ili nešto veće')}</option>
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
        <label for="f-message">${t('About the project', 'O projektu')}</label>
        <textarea id="f-message" name="message" rows="6" required maxlength="4000" aria-describedby="f-message-hint" placeholder="${t('For example: four apartments in Medulin, guests mostly from Germany, we want bookings without Booking.com.', 'Na primjer: četiri apartmana u Medulinu, gosti uglavnom iz Njemačke, želimo rezervacije bez Bookinga.')}"></textarea>
        <p class="field__hint" id="f-message-hint">${t('What you do, who your customers are and what the site should achieve.', 'Čime se bavite, tko su vam kupci i što stranica treba postići.')}</p>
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
    ${faqList(ctx, [FAQ[0], FAQ[1], FAQ[2], FAQ[7]])}
  </div>
</section>`;

  return {
    title: t('Contact and website enquiry | Matelion Studio', 'Kontakt i upit za web stranicu | Matelion Studio'),
    description: t('Tell Matelion Studio about your website project. Reply within one working day, in writing, with the next steps.', 'Pošaljite upit Matelion Studiju. Pisani odgovor u roku od jednog radnog dana, s idućim koracima.'),
    body,
    bodyClass: 'page-contact',
  };
}
