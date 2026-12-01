// 404, in both languages on one page.
import { lion } from '../lib/lion.mjs';

export default function notFound(ctx) {
  const body = `
<section class="notfound">
  <div class="notfound__inner wrap">
    <div class="notfound__mark">${lion({ variant: 'reversed', animate: true })}</div>
    <div class="notfound__copy">
      <p class="notfound__code">404</p>
      <h1 class="notfound__title">This page wandered off.</h1>
      <p lang="hr" class="notfound__hr">Ova je stranica zalutala.</p>
      <p>The address may be mistyped, or the page has moved. <span lang="hr">Adresa je možda pogrešno upisana ili je stranica premještena.</span></p>
      <ul class="notfound__links">
        <li><a href="${ctx.url('home', 'en')}">Home</a></li>
        <li><a href="${ctx.url('work', 'en')}">Work</a></li>
        <li><a href="${ctx.url('contact', 'en')}">Contact</a></li>
        <li lang="hr"><a href="${ctx.url('home', 'hr')}">Početna</a></li>
        <li lang="hr"><a href="${ctx.url('work', 'hr')}">Radovi</a></li>
        <li lang="hr"><a href="${ctx.url('contact', 'hr')}">Kontakt</a></li>
      </ul>
    </div>
  </div>
</section>`;
  return {
    title: 'Page not found | Stranica nije pronađena | Matelion Studio',
    description: 'This page does not exist. Ova stranica ne postoji.',
    body,
    bodyClass: 'page-404',
  };
}
