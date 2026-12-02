# Održavanje web stranice Matelion Studija

[English](maintenance.md) · [Natrag na README](../README.md)

## Brzi početak

| Što | Kako |
|---|---|
| Pogledati | Pokrenite `npx serve dist` (ili VS Code dodatak *Live Server*) i otvorite adresu koju ispiše. Linkovi nemaju `.html`, pa dvoklik na datoteke ne radi; za to postavite `linkStyle: 'html'` i ponovno pokrenite build. |
| Promijeniti | Uredite datoteke u `src/` ili `site.config.mjs`, pa pokrenite `node build.mjs` |
| Objaviti | Commit i push na `main`. Cloudflare Pages za minutu objavi mapu `dist` na matelionstudio.com. |

Za build treba [Node.js](https://nodejs.org) 18 ili noviji. Nema ovisnosti, pa nije potreban `npm install`.

## Gdje je što

- `site.config.mjs` – kontakt, cijene, dostupnost, podaci obrta (prvo ovo uredite)
- `src/pages/` – po jedna datoteka za svaku stranicu
- `src/data/projects.mjs` – tri studije slučaja (tekstovi, brojke, slike, mjesto za izjavu klijenta)
- `src/data/offer.mjs` – paketi, tipični projekti, česta pitanja
- `src/data/audiences.mjs` – tri vrste djelatnosti: kartice na početnoj i po jedna odredišna stranica (npr. `hr/web-stranice-za-apartmane-i-vile.html`)
- `src/data/us-pages.mjs` – dvije engleske stranice za klijente iz SAD-a (`us/...`)
- Cijene po playbooku: sve brojke su u `site.config.mjs` . Hrvatska verzija pokazuje pakete u eurima (`prices`, `care`, `addons`), engleska iste pakete u dolarima (`usd`, `careUsd`, `addonsUsd`). `foundingSpotsLeft` (broj ili `null`) prikazuje osnivačku ponudu, a `bookingUrl` vodi gumbe „Book a free call“ na tvoju stranicu za termine.
- `src/assets/css/style.css` i `src/assets/js/main.js` – izgled i ponašanje
- `dist/` – gotova stranica koju prenosite na hosting

## Svakodnevne izmjene

**Tekstovi** stoje jedan uz drugi, prvo engleski pa hrvatski: `t('Selected work', 'Odabrani radovi')`. Promijenite oba i pokrenite `node build.mjs`.

**Cijene, dostupnost, e-pošta, telefon** – sve u `site.config.mjs`. Prazne vrijednosti se ne prikazuju.

**Izjava klijenta** – u `src/data/projects.mjs` zamijenite `quote: null` stvarnim riječima i imenom klijenta.

**Vaša fotografija** – stavite je u `src/assets/img/` (npr. `matteo.jpg`, oko 800×1000 px) i upišite `founderPhoto: 'img/matteo.jpg'` u `site.config.mjs`.

## Objava

Stranica je na **Cloudflare Pages**, povezana s ovim repozitorijem:

| Postavka | Vrijednost |
|---|---|
| Glavna grana | `main` |
| Build naredba | *(prazno)* |
| Izlazna mapa | `dist` |
| Domena | `matelionstudio.com` (i `www`, preusmjeren) |

Mapa `dist` je namjerno u repozitoriju: ono što je u repozitoriju točno je ono što je online, a hostingu ne treba Node.js. Nakon svake izmjene pokrenite `node build.mjs`, commitajte `src` i `dist` i napravite push.

## Tražilice i sigurnost

- **Objava:** u `site.config.mjs` postavite `draft: false`. Dok je `true`, svaka stranica ima `noindex`, a `robots.txt` zabranjuje indeksiranje.
- **Linkovi:** `linkStyle: 'clean'` daje adrese bez `.html` (`/hr/radovi`), kakve poslužuje Cloudflare Pages. Za pregled s diska postavite `'html'` i ponovno pokrenite `node build.mjs`.
- **Strukturirani podaci:** svaka stranica opisuje studio, web i samu stranicu (schema.org), s mrvicama puta. Usluge i odredišne stranice imaju i FAQ.
- **`llms.txt`:** kratki tekstualni sažetak studija, cijena i stranica za tražilice odgovora (llmstxt.org). Gradi se sam iz podataka.
- **`robots.txt`:** pušta sve pretraživače i upućuje na sitemap. Sitemap ima datum zadnje izmjene i hreflang.
- **Sigurnost:** `_headers` (Cloudflare Pages, Netlify) i `.htaccess` (Apache) postavljaju CSP, HSTS i zabranu ugradnje u tuđe stranice. `.well-known/security.txt` kaže kamo prijaviti sigurnosni problem.
- **Brzina:** CSS i JS dobivaju oznaku verzije (`?v=…`), pa ih preglednik čuva godinu dana, a nakon svake izmjene odmah povlači novu verziju.
