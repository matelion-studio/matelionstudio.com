# Maintaining the Matelion Studio website

[Hrvatski](odrzavanje.md) · [Back to the README](../README.md)

## Quick start

| What | How |
|---|---|
| Look at it | Run `npx serve dist` (or the VS Code *Live Server* extension) and open the address it prints. Links have no `.html`, so double-clicking files does not work; for that, set `linkStyle: 'html'` and rebuild. |
| Change something | Edit the files in `src/` or `site.config.mjs`, then run `node build.mjs` |
| Publish | Commit and push to `main`. Cloudflare Pages publishes the `dist` folder to matelionstudio.com within a minute. |

Needs [Node.js](https://nodejs.org) 18 or newer for the build. The build has no dependencies, so there is nothing to `npm install`.

## Where things live

```
site.config.mjs        contact details, prices, availability, legal details  <- edit me first
build.mjs              turns src/ into dist/ (node build.mjs)
src/
  pages/               one file per page (home, work, case study, services, landing page, studio, contact, privacy, 404)
  data/projects.mjs    the three case studies (texts, facts, screenshots, client quote slot)
  data/audiences.mjs   the three kinds of business: home page cards + one landing page each
  data/us-pages.mjs    two English-only pages for US clients (us/...)
  data/offer.mjs       packages, care plans, add-ons, typical projects, FAQ
  lib/                 shared parts: layout (header, footer), lion, icons, components, routes
  assets/css/style.css all styling, table of contents at the top
  assets/js/main.js    menu, facet background, lion eyes, process animation, live measurements,
                       language demo, contact form, language tip
  assets/fonts/        Sora (SIL Open Font License), subset to Latin and Latin Extended
  assets/img/          social images, icons, project screenshots (AVIF + WebP)
tools/                 optional helpers (social images, AVIF) - not needed for the build
dist/                  the finished site - this is what you upload
```

## Everyday edits

**Texts.** Every text sits next to its translation, English first:

```js
t('Selected work', 'Odabrani radovi')
```

Change both, run `node build.mjs`, done. Page texts are in `src/pages/`, project texts in `src/data/projects.mjs`, packages and FAQ in `src/data/offer.mjs`.

**Prices, availability, email, phone.** All in `site.config.mjs`. Empty values (phone, WhatsApp, LinkedIn…) are hidden everywhere.

**A client quote.** In `src/data/projects.mjs`, replace `quote: null` with the client's real words and name. It appears on that case study.

**Your photo.** Put it in `src/assets/img/` (for example `matteo.jpg`, about 800×1000 px) and set `founderPhoto: 'img/matteo.jpg'` in `site.config.mjs`. Until then the lion stands in.

**Prices (playbook rules).** All numbers live in `site.config.mjs`: `prices` (Start, Business, Premium, custom projects, and `usdFrom` for the English site), `care` (monthly care plans) and `addons`. The Croatian site shows euro "from" prices; the English site never shows euros, only "Projects start at $990" and a "Book a free call" button. Set `foundingSpotsLeft` to a number to show the founding offer line on the Croatian site, and back to `null` when the places are gone. Set `bookingUrl` to your booking page and every "Book a free call" button goes there.

**A landing page.** Each entry in `src/data/audiences.mjs` becomes a card on the home page, a link in the footer and on the services page, and its own page in English and Croatian (for example `websites-for-holiday-homes.html` and `hr/web-stranice-za-apartmane-i-vile.html`). Copy an entry to add another kind of business.

**A new project.** Add screenshots to `src/assets/img/work/` in the same sizes and naming (`name-720.webp`, `name-1440.webp` for desktop, `name-390.webp`, `name-780.webp` for phone), add their sizes to `src/data/images.json`, then copy one project block in `src/data/projects.mjs` and give it a new `key` and `slug`. The build makes its English and Croatian case-study pages, adds it to the work page and the sitemap. `node tools/make-avif.mjs` makes the lighter AVIF copies (needs `npm i -D sharp`).

## Publishing

The site is hosted on **Cloudflare Pages**, connected to this repository:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | *(none)* |
| Build output directory | `dist` |
| Custom domain | `matelionstudio.com` (and `www`, redirected) |

`dist` is committed on purpose: what is in the repository is exactly what is online, and the host needs no Node.js. After any change, run `node build.mjs`, commit both `src` and `dist`, and push.

`dist/_headers` sets the security and caching headers on Cloudflare Pages and Netlify; `dist/.htaccess` does the same on Apache hosting.

## Search, answer engines and security

- **Launch:** set `draft: false` in `site.config.mjs`. While it is `true`, every page has `noindex` and `robots.txt` blocks crawling.
- **Links:** `linkStyle: 'clean'` gives addresses without `.html` (`/work`), as Cloudflare Pages serves them. To preview from disk, set `'html'` and rebuild.
- **Structured data:** every page describes the studio, the website and the page itself (schema.org), with breadcrumbs. Services and landing pages add FAQ.
- **`llms.txt`:** a plain-text summary of the studio, prices and pages for answer engines (llmstxt.org), built from the data.
- **`robots.txt`:** welcomes every crawler and points to the sitemap. The sitemap carries last-modified dates and hreflang.
- **Security:** `_headers` (Cloudflare Pages, Netlify) and `.htaccess` (Apache) set CSP, HSTS and frame blocking. `.well-known/security.txt` says where to report a security problem.
- **Speed:** CSS and JS are versioned (`?v=…`), so browsers cache them for a year and still fetch every change at once.
## Credits

- Typeface: Sora, SIL Open Font License 1.1 (`src/assets/fonts/OFL.txt`).
- Lion mark, icons and illustrations: Matelion Studio.
- Project screenshots: the studio's own projects. Photos in the Villa Istra Kamenjak screenshots belong to the property owner; photos in the Ridgeback Barber Co. concept are from Unsplash.
