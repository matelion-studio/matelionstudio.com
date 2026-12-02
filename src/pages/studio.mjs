// Studio (about) page.
import { lion } from '../lib/lion.mjs';
import { pageHero, ctaBand } from '../lib/sections.mjs';
import { founderFigure } from './home.mjs';

export default function studio(ctx) {
  const { t, config } = ctx;
  const principles = [
    { title: t('You talk to the person doing the work', 'Razgovarate s osobom koja radi posao'), text: t('No account managers and no hand-offs. The person on the first call is the person who builds your site.', 'Nema posrednika ni predaje projekta drugome. Osoba s kojom razgovarate prvi put ista je ona koja izrađuje vašu stranicu.') },
    { title: t('Speed is part of the design', 'Brzina je dio dizajna'), text: t('Every image, font and script has to earn its kilobytes. Fast pages keep visitors and help with search rankings.', 'Svaka slika, font i skripta moraju zaslužiti svoje kilobajte. Brze stranice zadržavaju posjetitelje i pomažu na tražilicama.') },
    { title: t('Every language, properly', 'Svaki jezik kako treba'), text: t('More than translated words: each language gets its own dates, prices, page titles and search settings.', 'Više od prevedenih riječi: svaki jezik dobiva svoje datume, cijene, naslove stranica i postavke za tražilice.') },
    { title: t('Plain words', 'Jednostavne riječi'), text: t('Explanations without jargon, and websites written so your customers understand them at a glance.', 'Objašnjenja bez žargona i stranice napisane tako da ih vaši kupci razumiju na prvi pogled.') },
    { title: t('Yours to keep', 'Sve ostaje vaše'), text: t('The domain, the hosting account, the code and the content are in your name. You are never locked in.', 'Domena, hosting, kod i sadržaj glase na vas. Nikad niste vezani uz studio.') },
    { title: t('Honest by default', 'Iskreno, uvijek'), text: t('Concept work is labelled as concept work, there are no invented reviews, and if a project is not a good fit, you will hear it from me first.', 'Konceptni radovi označeni su kao koncepti, nema izmišljenih recenzija, a ako projekt nije dobar izbor za vas, prvo ćete to čuti od mene.') },
  ];
  const tools = ['HTML', 'CSS', 'JavaScript', 'Vue', 'Node.js', 'Git', 'Playwright', 'Lighthouse', 'Netlify', 'Cloudflare Pages', 'GitHub Pages'];
  const notes = [
    { pos: 'tl', title: t('Built to lead', 'Stvoren da vodi'), text: t('A lion leads its pride. That is the studio’s promise too: websites built to lead your visitors to one step, getting in touch.', 'Lav predvodi svoj čopor. To je i obećanje studija: web stranice koje posjetitelje vode do jednog koraka, a to je upit.') },
    { pos: 'tr', title: t('Fourteen facets', 'Četrnaest ploha'), text: t('Seven on each side, each one placed on purpose. Websites get built the same way.', 'Sedam sa svake strane, svaka postavljena s razlogom. Na isti način nastaju i web stranice.') },
    { pos: 'bl', title: t('Three blues and white', 'Tri plave i bijela'), text: t('Ink, royal and cyan, with white for the face. The palette never gets louder than that.', 'Tamnoplava, kraljevska plava i cijan, s bijelim licem. Paleta nikad ne postaje glasnija od toga.') },
    { pos: 'br', title: t('A mane made of code', 'Griva od koda'), text: t('The two sides of the mane form a &lt; and a &gt;, the first and last characters of every HTML tag.', 'Dvije strane grive čine &lt; i &gt;, prvi i zadnji znak svake HTML oznake.') },
  ];

  const body = `
${pageHero(ctx, {
    title: t('A web studio in Pula', 'Web studio iz Pule'),
    lead: t('Matelion Studio designs and builds websites for businesses in Croatia and abroad. From the first call to launch, you work directly with the developer who builds your site.', 'Matelion Studio dizajnira i izrađuje web stranice za tvrtke u Hrvatskoj i inozemstvu. Od prvog razgovora do objave radite izravno s developerom koji gradi vašu stranicu.'),
  })}

<section class="section founder founder--page" aria-labelledby="story-title">
  <div class="wrap founder__grid${config.founderPhoto ? '' : ' founder__grid--solo'}">
    ${founderFigure(ctx, { large: true, hideWithoutPhoto: true })}
    <div class="founder__copy">
      <h2 class="h2" id="story-title">${t(`Hi, I’m ${config.founder}`, `Bok, ja sam ${config.founder}`)}</h2>
      <p class="founder__lead">${t('I live and work in Pula. I studied Business Informatics at Juraj Dobrila University of Pula, so I think about a website as part of a business. I see it as the core marketing tool: the place where customers find you, get to know you and decide to get in touch.', 'Živim i radim u Puli. Studirao sam poslovnu informatiku na Sveučilištu Jurja Dobrile u Puli, pa web stranicu promatram kao dio posla. Smatram je osnovnim alatom u marketingu: to je mjesto gdje vas kupci pronalaze, upoznaju i odlučuju vam se javiti.')}</p>
      <p>${t('I build every site to fit your business, with a focus on speed, your customers’ languages and good visibility on Google.', 'Svaku stranicu izrađujem po mjeri vašeg posla, s naglaskom na brzinu, jezike vaših kupaca i dobru vidljivost na Googleu.')}</p>
      <p>${t('For you, that means a few things. The same person runs your project from start to finish, so nothing gets lost in a hand-off. You get answers quickly, with no one in between. And you know the price up front, in writing.', 'Za vas to znači nekoliko stvari. Vaš projekt od početka do kraja vodi ista osoba, pa se ništa ne izgubi u prijenosu. Odgovor dobivate brzo i bez posrednika. Cijenu znate unaprijed, u pisanom obliku.')}</p>
      ${config.social.github ? `<p>${t(`The code of my projects is public on <a href="${config.social.github}" target="_blank" rel="noopener">GitHub</a>, so you can see how I work before we talk.`, `Kod mojih projekata javno je dostupan na <a href="${config.social.github}" target="_blank" rel="noopener">GitHubu</a>, pa prije razgovora možete vidjeti kako radim.`)}</p>` : ''}
      <p>${t('I work in English and Croatian. Happy to meet in person around Pula, and on a video call anywhere else.', 'Radim na hrvatskom i engleskom. Rado se nađem uživo u okolici Pule, a s ostalima na videopozivu.')}</p>
    </div>
  </div>
</section>

<section class="section section--mist mark-read" aria-labelledby="mark-title">
  <div class="wrap">
    <div class="section-head">
      <h2 class="h2" id="mark-title">${t('How to read the lion', 'Kako čitati lava')}</h2>
      <p class="section-lead">${t('Every part of the mark means something. That is how I approach a website too.', 'Svaki dio znaka nešto znači. Tako pristupam i web stranicama.')}</p>
    </div>
    <div class="mark-read__stage">
      <div class="mark-read__lion">${lion({ variant: 'color', label: t('The Matelion lion', 'Matelionov lav') })}</div>
      ${notes.map((n) => `<div class="mark-note mark-note--${n.pos}"><h3 class="mark-note__title">${n.title}</h3><p>${n.text}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="principles-title">
  <div class="wrap">
    <div class="section-head"><h2 class="h2" id="principles-title">${t('How I work', 'Kako radim')}</h2></div>
    <ul class="principles principles--text">
      ${principles.map((p) => `<li class="principle"><h3 class="principle__title">${p.title}</h3><p>${p.text}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--ink tools" aria-labelledby="tools-title">
  <div class="wrap tools__inner">
    <h2 class="h2" id="tools-title">${t('Tools', 'Alati')}</h2>
    <ul class="tools__list">${tools.map((x) => `<li>${x}</li>`).join('')}</ul>
    <p class="tools__note">${t('Chosen for speed, reliability and long life, not for fashion.', 'Odabrani zbog brzine, pouzdanosti i dugog vijeka, a ne zbog mode.')}</p>
  </div>
</section>

${ctaBand(ctx)}`;

  return {
    title: t('About the studio, a web designer in Pula | Matelion Studio', 'O studiju, web dizajner iz Pule | Matelion Studio'),
    description: t('Matelion is a web studio in Pula where you work directly with the developer. Meet the way of working, the principles and the story of the lion.', 'Matelion je web studio iz Pule u kojem radite izravno s developerom. Upoznajte način rada, načela i priču o lavu.'),
    body,
    bodyClass: 'page-studio',
  };
}
