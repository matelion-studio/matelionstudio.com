/* =============================================================================
   MATELION STUDIO · main.js
   Every feature here is an enhancement: the site reads and works without it.
   1 Header and menu     4 Lion eyes          7 Language demo
   2 Copy buttons        5 Process stages     8 Contact form
   3 Facet field         6 Measured numbers   9 Language tip
   ========================================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  };
  var locale = doc.lang === 'hr' ? 'hr-HR' : 'en-GB';

  /* 1 · Header and menu ------------------------------------------------------ */
  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var menuBtn = document.querySelector('[data-menu-btn]');
  var nav = document.querySelector('[data-nav]');
  if (header && menuBtn && nav) {
    var label = menuBtn.querySelector('.sr-only');
    var isOpen = function () { return menuBtn.getAttribute('aria-expanded') === 'true'; };
    var setOpen = function (open) {
      if (open) header.setAttribute('data-open', ''); else header.removeAttribute('data-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? label.getAttribute('data-label-close') : label.getAttribute('data-label-open');
      doc.classList.toggle('menu-open', open);
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus({ preventScroll: true });
      }
    };
    menuBtn.addEventListener('click', function () { setOpen(!isOpen()); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    header.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { setOpen(false); menuBtn.focus(); return; }
      if (e.key !== 'Tab') return;
      // Keep focus inside the open menu.
      var items = Array.prototype.filter.call(
        header.querySelectorAll('a[href], button:not([disabled])'),
        function (el) { return el.offsetParent !== null; }
      );
      if (!items.length) return;
      var firstEl = items[0], lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    });
    var wide = window.matchMedia('(min-width: 981px)');
    var onWide = function (e) { if (e.matches && isOpen()) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
  }

  /* 2 · Copy buttons --------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var text = b.getAttribute('data-copy');
    var out = b.querySelector('.email-copy__label');
    var done = function (ok) {
      if (!out) return;
      out.textContent = ok ? b.getAttribute('data-copied') : '';
      clearTimeout(b._copyTimer);
      b._copyTimer = setTimeout(function () { out.textContent = ''; }, 2200);
    };
    var selectText = function () {
      var link = b.parentNode && b.parentNode.querySelector('.email-copy__link');
      if (!link) return;
      var range = document.createRange();
      range.selectNodeContents(link);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { selectText(); done(false); });
    } else { selectText(); done(false); }
  });

  /* 3 · Facet field behind the hero ------------------------------------------ */
  var field = document.querySelector('[data-facet-field]');
  var hero = document.querySelector('[data-hero]');
  var facet = null;
  if (field && hero && field.getContext) facet = facetField(field, hero);

  function facetField(canvas, host) {
    // Data saver or a very weak device: keep the plain hero background.
    var conn = navigator.connection;
    if ((conn && conn.saveData) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)) return null;
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;
    var W = 0, H = 0, tris = [], raf = 0, visible = true, lastPointer = -1e9, seed = 7;
    var light = { x: 0.74, y: 0.42 }, target = { x: 0.74, y: 0.42 };
    var INK = [11, 31, 69], INK2 = [17, 41, 88], ROYAL = [23, 70, 181], AZURE = [28, 134, 216];
    var rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

    function build() {
      var r = canvas.getBoundingClientRect();
      if (Math.round(r.width) === Math.round(W) && Math.round(r.height) === Math.round(H) && tris.length) return false;
      W = r.width; H = r.height;
      if (!W || !H) return false;
      // Big soft shapes: phones get a lighter canvas, the pattern looks the same.
      var dpr = Math.min(window.devicePixelRatio || 1, finePointer.matches ? 2 : 1.25);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed = 7;
      var cell = W < 640 ? 70 : 104;
      var cols = Math.ceil(W / cell) + 2, rows = Math.ceil(H / cell) + 2, pts = [], i, j;
      for (j = 0; j <= rows; j++) {
        pts[j] = [];
        for (i = 0; i <= cols; i++) {
          pts[j][i] = [(i - 1) * cell + (rnd() - 0.5) * cell * 0.75, (j - 1) * cell + (rnd() - 0.5) * cell * 0.75];
        }
      }
      tris = [];
      var add = function (a, b, c) {
        tris.push({ p: [a, b, c], cx: (a[0] + b[0] + c[0]) / 3, cy: (a[1] + b[1] + c[1]) / 3, s: rnd() });
      };
      for (j = 0; j < rows; j++) {
        for (i = 0; i < cols; i++) {
          var a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i], d = pts[j + 1][i + 1];
          if ((i + j) % 2) { add(a, b, d); add(a, d, c); } else { add(a, b, c); add(b, d, c); }
        }
      }
      return true;
    }

    function draw() {
      if (!W || !H) return;
      var lx = light.x * W, ly = light.y * H, R = Math.max(W, H) * 0.4;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';
      for (var n = 0; n < tris.length; n++) {
        var t = tris[n];
        var dx = t.cx - lx, dy = t.cy - ly;
        var k = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / R);
        k = k * k * (3 - 2 * k);
        var s = t.s * 0.9;
        var r = INK[0] + (INK2[0] - INK[0]) * s, g = INK[1] + (INK2[1] - INK[1]) * s, b = INK[2] + (INK2[2] - INK[2]) * s;
        var kk = k * (0.3 + t.s * 0.28);
        r += (ROYAL[0] - r) * kk; g += (ROYAL[1] - g) * kk; b += (ROYAL[2] - b) * kk;
        if (k > 0.8) { var ka = (k - 0.8) * 0.6 * t.s; r += (AZURE[0] - r) * ka; g += (AZURE[1] - g) * ka; b += (AZURE[2] - b) * ka; }
        var col = 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.moveTo(t.p[0][0], t.p[0][1]);
        ctx.lineTo(t.p[1][0], t.p[1][1]);
        ctx.lineTo(t.p[2][0], t.p[2][1]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    function tick(now) {
      raf = 0;
      var idle = now - lastPointer > 2600;
      if (idle && finePointer.matches && !reduceMotion.matches) {
        var tt = now / 1000;
        target.x = 0.7 + Math.sin(tt * 0.21) * 0.18;
        target.y = 0.42 + Math.cos(tt * 0.29) * 0.22;
      }
      // Phones and tablets draw the final state at once instead of easing towards it.
      var ease = finePointer.matches ? 0.07 : 1;
      light.x += (target.x - light.x) * ease;
      light.y += (target.y - light.y) * ease;
      draw();
      var moving = Math.abs(target.x - light.x) + Math.abs(target.y - light.y) > 0.0015;
      if (visible && !document.hidden && !reduceMotion.matches && (moving || (idle && finePointer.matches))) kick();
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }

    var start = function () {
      build(); draw();
      canvas.classList.add('is-ready');
      var onResize = function () { if (build()) draw(); };
      if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(canvas);
      else window.addEventListener('resize', onResize);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (visible) kick();
        }).observe(host);
      }
      document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
      kick();
    };
    // Paint the headline first; the pattern follows a moment later.
    if (document.readyState === 'complete') setTimeout(start, 60);
    else window.addEventListener('load', function () { setTimeout(start, 60); });

    return {
      point: function (clientX, clientY) {
        var r = canvas.getBoundingClientRect();
        target.x = (clientX - r.left) / r.width;
        target.y = (clientY - r.top) / r.height;
        lastPointer = performance.now();
        kick();
      }
    };
  }

  /* 4 · The lion watches the pointer ----------------------------------------- */
  var heroLion = hero && hero.querySelector('.lion');
  var eyes = heroLion && heroLion.querySelector('.lion-eyes');
  if (hero) {
    hero.addEventListener('pointermove', function (e) {
      if (reduceMotion.matches) return;
      if (facet) facet.point(e.clientX, e.clientY);
      if (!eyes || !finePointer.matches) return;
      var r = heroLion.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height * 0.4;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var m = Math.min(1, len / 400) * 3.2;
      eyes.style.transform = 'translate(' + (dx / len * m).toFixed(2) + 'px,' + (dy / len * m * 0.7).toFixed(2) + 'px)';
    });
    hero.addEventListener('pointerleave', function () { if (eyes) eyes.style.transform = ''; });
  }

  /* 5 · Process: the lion builds as the steps scroll by ---------------------- */
  var proc = document.querySelector('[data-process]');
  if (proc && 'IntersectionObserver' in window) {
    var big = proc.querySelector('.plion--big');
    var stageDots = proc.querySelectorAll('[data-stage-dot]');
    var steps = proc.querySelectorAll('[data-step]');
    var setStage = function (n) {
      if (big) big.setAttribute('data-stage', String(n));
      Array.prototype.forEach.call(stageDots, function (d) { d.classList.toggle('is-on', Number(d.getAttribute('data-stage-dot')) <= n); });
    };
    if (big && steps.length) {
      setStage(1);
      var ratios = {};
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { ratios[en.target.getAttribute('data-step')] = en.isIntersecting ? en.intersectionRatio : 0; });
        var best = 0, bestN = 0;
        Object.keys(ratios).forEach(function (k) { if (ratios[k] > best) { best = ratios[k]; bestN = Number(k); } });
        if (bestN) setStage(bestN);
      }, { rootMargin: '-38% 0px -38% 0px', threshold: [0, 0.2, 0.5, 0.8, 1] });
      Array.prototype.forEach.call(steps, function (s) { io.observe(s); });
    }
  }

  /* 6 · Measured on this page ------------------------------------------------ */
  var measure = document.querySelector('[data-measure]');
  if (measure && window.performance && performance.getEntriesByType) {
    var fillMetrics = function () {
      var navEntry = performance.getEntriesByType('navigation')[0];
      var res = performance.getEntriesByType('resource');
      var bytes = 0, files = 0;
      if (navEntry) { files += 1; bytes += navEntry.transferSize || navEntry.encodedBodySize || 0; }
      res.forEach(function (r) { files += 1; bytes += r.transferSize || r.encodedBodySize || 0; });
      var load = navEntry ? (navEntry.loadEventEnd || navEntry.domContentLoadedEventEnd) - navEntry.startTime : 0;
      var fmt = function (n, d) { return new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n); };
      var put = function (k, v) {
        var el = measure.querySelector('[data-metric="' + k + '"]');
        if (el && v) { el.textContent = v; el.classList.add('is-live'); }
      };
      if (load > 0 && load < 60000) put('load', fmt(load / 1000, 2) + ' s');
      if (bytes > 2048) put('weight', fmt(bytes / 1024, 0) + ' KB');
      if (files > 1 && bytes > 2048) put('requests', String(files));
      put('cookies', String(document.cookie ? document.cookie.split(';').filter(function (c) { return c.trim(); }).length : 0));
    };
    if (document.readyState === 'complete') setTimeout(fillMetrics, 50);
    else window.addEventListener('load', function () { setTimeout(fillMetrics, 50); });
  }

  /* 7 · Language demo -------------------------------------------------------- */
  var demo = document.querySelector('[data-lang-demo]');
  if (demo) {
    var DEMO = {
      en: { locale: 'en-GB', title: 'Sea-view apartment', meta: '4 guests, 2 bedrooms', nights: '7 nights', total: 'Total', cta: 'Check availability' },
      hr: { locale: 'hr-HR', title: 'Apartman s pogledom na more', meta: '4 gosta, 2 spavaće sobe', nights: '7 noćenja', total: 'Ukupno', cta: 'Provjerite dostupnost' },
      de: { locale: 'de-DE', title: 'Apartment mit Meerblick', meta: '4 Gäste, 2 Schlafzimmer', nights: '7 Nächte', total: 'Gesamt', cta: 'Verfügbarkeit prüfen' },
      it: { locale: 'it-IT', title: 'Appartamento con vista mare', meta: '4 ospiti, 2 camere da letto', nights: '7 notti', total: 'Totale', cta: 'Verifica disponibilità' }
    };
    var card = demo.querySelector('[data-demo-card]');
    var chips = demo.querySelectorAll('[data-demo-lang]');
    var renderDemo = function (l) {
      var d = DEMO[l];
      if (!d || !card) return;
      var a = new Date(2027, 5, 14), b = new Date(2027, 5, 21), range;
      var df = new Intl.DateTimeFormat(d.locale, { day: 'numeric', month: 'long', year: 'numeric' });
      try { range = df.formatRange(a, b); } catch (e) { range = df.format(a) + ' – ' + df.format(b); }
      var vals = {
        title: d.title, meta: d.meta, nights: d.nights, total: d.total, cta: d.cta, range: range,
        price: new Intl.NumberFormat(d.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(595)
      };
      var swap = function () {
        Array.prototype.forEach.call(card.querySelectorAll('[data-demo]'), function (el) { el.textContent = vals[el.getAttribute('data-demo')]; });
        card.setAttribute('lang', l);
        card.classList.remove('is-swapping');
      };
      Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-demo-lang') === l)); });
      if (reduceMotion.matches) { swap(); return; }
      card.classList.add('is-swapping');
      setTimeout(swap, 170);
    };
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener('click', function () { renderDemo(c.getAttribute('data-demo-lang')); });
    });
  }

  /* 8 · Contact form --------------------------------------------------------- */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    var statusEl = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('[data-submit]');
    var openedAt = Date.now(), lastSent = 0;
    var msg = function (k) { return form.getAttribute('data-msg-' + k) || ''; };
    var setStatus = function (text, kind) {
      statusEl.textContent = text;
      statusEl.classList.toggle('is-ok', kind === 'ok');
      statusEl.classList.toggle('is-error', kind === 'error');
    };

    var pkgSelect = form.querySelector('#f-package');
    var applyHash = function () {
      var m = (window.location.hash || '').match(/^#package-(start|business|premium)$/);
      if (m && pkgSelect) pkgSelect.value = m[1];
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);

    var required = [form.querySelector('#f-name'), form.querySelector('#f-email'), form.querySelector('#f-message')];
    var showError = function (input, text) {
      var err = form.querySelector('#' + input.id + '-error');
      if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      if (!err) return;
      err.textContent = text || '';
      err.hidden = !text;
      var ids = (input.getAttribute('aria-describedby') || '').split(' ').filter(function (x) { return x && x !== err.id; });
      if (text) ids.push(err.id);
      if (ids.length) input.setAttribute('aria-describedby', ids.join(' ')); else input.removeAttribute('aria-describedby');
    };
    var check = function (input) {
      var v = input.value.trim();
      if (!v) return msg('required');
      if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return msg('email');
      if (input.id === 'f-message' && v.length < 20) return msg('short');
      return '';
    };
    required.forEach(function (input) {
      if (!input) return;
      input.addEventListener('blur', function () { if (input.value.trim()) showError(input, check(input)); });
      input.addEventListener('input', function () { if (input.getAttribute('aria-invalid')) showError(input, check(input)); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var trap = form.querySelector('#f-website');
      if (trap && trap.value) return;
      var firstBad = null;
      required.forEach(function (input) {
        if (!input) return;
        var problem = check(input);
        showError(input, problem);
        if (problem && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      if (Date.now() - openedAt < 3000 || Date.now() - lastSent < 30000) { setStatus(msg('wait'), 'error'); return; }

      var val = function (sel) { var el = form.querySelector(sel); return el ? el.value.trim() : ''; };
      var needs = Array.prototype.map.call(form.querySelectorAll('input[name="needs"]:checked'), function (c) { return c.value; });
      var reply = form.querySelector('input[name="reply_language"]:checked');
      var data = {
        name: val('#f-name'),
        email: val('#f-email'),
        phone: val('#f-phone'),
        business: val('#f-business'),
        needs: needs.join(', '),
        package: pkgSelect ? pkgSelect.options[pkgSelect.selectedIndex].text : '',
        timeline: val('#f-timeline'),
        message: val('#f-message'),
        reply_language: reply ? reply.value : '',
        page_language: form.getAttribute('data-lang') === 'hr' ? 'Croatian' : 'English'
      };
      var subject = 'New project enquiry from ' + data.name;
      var key = form.getAttribute('data-key');

      if (key) {
        setStatus(msg('sending'), '');
        submitBtn.disabled = true;
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.assign({ access_key: key, subject: subject, from_name: 'Matelion Studio website', replyto: data.email }, data))
        }).then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (json) {
            if (!res.ok || json.success === false) throw new Error('send failed');
            lastSent = Date.now();
            form.classList.add('is-sent');
            setStatus(msg('sent'), 'ok');
            form.reset();
          });
        }).catch(function () {
          setStatus(msg('error'), 'error');
        }).then(function () { submitBtn.disabled = false; });
      } else {
        // The visitor sees this email before sending it, so it uses the page's language
        // and the labels they picked, not the internal values.
        var hr = form.getAttribute('data-lang') === 'hr';
        var L = hr
          ? { name: 'Ime', email: 'E-pošta', phone: 'Telefon', business: 'Tvrtka ili objekt', needs: 'Treba mi', pkg: 'Paket', time: 'Rok', reply: 'Odgovor na jeziku' }
          : { name: 'Name', email: 'Email', phone: 'Phone', business: 'Business', needs: 'Needs', pkg: 'Package', time: 'Timeline', reply: 'Reply in' };
        var shown = function (sel) { var el = form.querySelector(sel); return el && el.selectedIndex > -1 ? el.options[el.selectedIndex].text : ''; };
        var needText = Array.prototype.map.call(form.querySelectorAll('input[name="needs"]:checked'), function (c) {
          var l = c.closest('label'); return l ? l.textContent.trim() : c.value;
        }).join(', ');
        var replyLabel = reply && reply.closest('label') ? reply.closest('label').textContent.trim() : data.reply_language;
        var lines = [
          L.name + ': ' + data.name,
          L.email + ': ' + data.email,
          data.phone ? L.phone + ': ' + data.phone : '',
          data.business ? L.business + ': ' + data.business : '',
          needText ? L.needs + ': ' + needText : '',
          L.pkg + ': ' + data.package,
          L.time + ': ' + shown('#f-timeline'),
          replyLabel ? L.reply + ': ' + replyLabel : '',
          '\u200b',
          data.message
        ].filter(function (x) { return x !== ''; }).map(function (x) { return x === '\u200b' ? '' : x; });
        if (hr) subject = 'Upit za projekt: ' + data.name;
        lastSent = Date.now();
        setStatus(msg('mailto'), 'ok');
        window.location.href = 'mailto:' + form.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      }
    });
  }

  /* 9 · Language tip --------------------------------------------------------- */
  var tip = document.querySelector('[data-lang-tip]');
  if (tip && !store.get('matelion-lang-tip')) {
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(function (l) { return String(l).toLowerCase(); });
    var wantsHr = langs.some(function (l) { return l.indexOf('hr') === 0; });
    var slavic = langs.some(function (l) { return /^(hr|bs|sr|sh|sl)\b/.test(l); });
    var suggest = tip.getAttribute('data-suggest');
    if ((suggest === 'hr' && wantsHr) || (suggest === 'en' && !slavic)) {
      setTimeout(function () { tip.hidden = false; }, 1400);
    }
    var closeTip = tip.querySelector('[data-lang-tip-close]');
    if (closeTip) closeTip.addEventListener('click', function () { tip.hidden = true; store.set('matelion-lang-tip', 'closed'); });
  }
  document.addEventListener('click', function (e) {
    var l = e.target.closest('[data-lang-link]');
    if (l) store.set('matelion-lang-tip', 'chosen');
  });
})();
