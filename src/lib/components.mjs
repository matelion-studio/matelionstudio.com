// Small building blocks shared by the pages.
import { readFileSync, existsSync } from 'node:fs';
import { icon, bracket } from './icons.mjs';

const DIMS = JSON.parse(readFileSync(new URL('../data/images.json', import.meta.url), 'utf8'));
const WORK_DIR = new URL('../assets/img/work/', import.meta.url);
const hasAvif = (name) => existsSync(new URL(name + '.avif', WORK_DIR));

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Button / link styled as a button.
export function btn({ href, label, variant = 'primary', size = '', iconName = '', external = false, attrs = '' }) {
  const ext = external ? ' target="_blank" rel="noopener"' : '';
  const ic = iconName ? icon(iconName, { size: 18 }) : '';
  return `<a class="btn btn--${variant}${size ? ' btn--' + size : ''}" href="${href}"${ext} ${attrs}><span>${label}</span>${ic}</a>`;
}

// Text link that ends in the mane bracket.
export function more(href, label, attrs = '') {
  return `<a class="more" href="${href}" ${attrs}><span>${label}</span>${bracket('right')}</a>`;
}

// Responsive screenshot. kind: 'd' desktop (720/1440) or 'm' phone (390/780).
export function shotImg(ctx, base, { kind = 'd', alt = '', sizes, eager = false, className = '' } = {}) {
  const b = typeof base === 'object' ? ctx.pick(base) : base;
  const [w, h] = DIMS[b] || [1440, 900];
  const [s, l] = kind === 'd' ? [720, 1440] : [390, 780];
  const srcset = `${ctx.asset(`img/work/${b}-${s}.webp`)} ${s}w, ${ctx.asset(`img/work/${b}-${l}.webp`)} ${l}w`;
  const sz = sizes || (kind === 'd' ? '(min-width: 1100px) 760px, 92vw' : '(min-width: 1100px) 220px, 34vw');
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  const img = `<img class="${className}" src="${ctx.asset(`img/work/${b}-${s}.webp`)}" srcset="${srcset}" sizes="${sz}" width="${w}" height="${h}" alt="${esc(alt)}" ${loading} decoding="async">`;
  // AVIF first (about a third lighter), WebP for older browsers.
  if (hasAvif(`${b}-${s}`) && hasAvif(`${b}-${l}`)) {
    const avif = `${ctx.asset(`img/work/${b}-${s}.avif`)} ${s}w, ${ctx.asset(`img/work/${b}-${l}.avif`)} ${l}w`;
    return `<picture><source type="image/avif" srcset="${avif}" sizes="${sz}">${img}</picture>`;
  }
  return img;
}

// Laptop-style browser frame with a phone overlapping it.
export function deviceShot(ctx, project, { eager = false, size = 'card' } = {}) {
  const desktopSizes = size === 'hero' ? '(min-width: 1240px) 900px, 88vw' : size === 'small' ? '(min-width: 1100px) 520px, 86vw' : '(min-width: 1100px) 720px, 88vw';
  const phoneSizes = size === 'hero' ? '(min-width: 1240px) 230px, 28vw' : '(min-width: 1100px) 160px, 26vw';
  return `<div class="device device--${size}">
  <div class="device-desktop">
    <div class="device-bar" aria-hidden="true"><span class="device-dots"><i></i><i></i><i></i></span><span class="device-url">${esc(project.liveLabel)}</span></div>
    ${shotImg(ctx, project.shots.desktop, { kind: 'd', alt: ctx.pick(project.alt.desktop), sizes: desktopSizes, eager })}
  </div>
  <div class="device-phone">${shotImg(ctx, project.shots.phone, { kind: 'm', alt: ctx.pick(project.alt.phone), sizes: phoneSizes, eager })}</div>
</div>`;
}

export function conceptTag(ctx, project) {
  return project.concept ? `<span class="tag tag--concept">${ctx.t('Concept', 'Koncept')}</span>` : '';
}

// Copy-to-clipboard email line (mailto links are not reliable everywhere).
export function emailCopy(ctx, { className = '' } = {}) {
  const e = ctx.config.email;
  if (!e) return '';
  return `<span class="email-copy ${className}">
  <a class="email-copy__link" href="mailto:${e}">${e}</a>
  <button class="email-copy__btn" type="button" data-copy="${e}" data-copied="${ctx.t('Copied', 'Kopirano')}" aria-label="${ctx.t('Copy email address', 'Kopiraj adresu e-pošte')}">${icon('copy', { size: 18 })}<span class="email-copy__label" aria-live="polite"></span></button>
</span>`;
}

export function availability(ctx, { className = '' } = {}) {
  if (!ctx.config.availability) return '';
  return `<p class="availability ${className}"><span class="pulse" aria-hidden="true"></span>${ctx.pick(ctx.config.availability)}</p>`;
}

// A legal value counts as filled in once it no longer looks like "[placeholder]".
export const filled = (v) => Boolean(v && !/^\[|\]$/.test(String(v).trim()));

// The business details the law asks for (Zakon o elektroničkoj trgovini), in the
// playbook's order. Details still in [brackets] are left out until filled in.
export function legalLine(ctx) {
  const { config, t } = ctx;
  const L = config.legal;
  const name = filled(L.tradeName) ? esc(L.tradeName) : 'Matelion Studio';
  const first = [name, filled(L.owner) ? `${t('owner', 'vl.')} ${esc(L.owner)}` : '', filled(L.address) ? esc(L.address) + t(', Croatia', '') : ''].filter(Boolean).join(', ');
  const parts = [
    first,
    filled(L.oib) ? `${t('Tax ID (OIB)', 'OIB')} ${esc(L.oib)}` : '',
    filled(L.register) ? t(`Croatian Crafts Register no. ${esc(L.register)}`, `MBO ${esc(L.register)}, Obrtni registar`) : '',
    config.vatNote ? t('Not VAT-registered', 'Obrt nije u sustavu PDV-a') : '',
    config.email ? esc(config.email) : '',
  ].filter(Boolean);
  return parts.join(' · ');
}
