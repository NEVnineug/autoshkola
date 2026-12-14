/* Автошкола «Карат» — interactions. No dependencies. */
(function () {
  'use strict';
  var d = document, w = window;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var script = d.currentScript || $('script[data-endpoint]');
  var CFG = {
    endpoint: script ? script.getAttribute('data-endpoint') : '',
    hosts: script ? (script.getAttribute('data-hosts') || '').split(',') : [],
    mailto: script ? script.getAttribute('data-mailto') : ''
  };
  var LIVE = CFG.hosts.indexOf(location.hostname) !== -1;

  /* ---------- header: scrolled state, mobile action bar ---------- */
  var header = $('#header'), mbar = $('#mbar');
  var onScroll = function () {
    var y = w.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (mbar) mbar.classList.toggle('is-visible', y > 480);
  };
  w.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- promo bar (dismissible, remembered) ---------- */
  var promo = $('#promo-bar');
  try { if (promo && !localStorage.getItem('karat-promo-closed')) promo.hidden = false; } catch (e) { if (promo) promo.hidden = false; }
  $$('[data-promo-close]').forEach(function (b) {
    b.addEventListener('click', function () { promo.hidden = true; try { localStorage.setItem('karat-promo-closed', '1'); } catch (e) {} });
  });

  /* ---------- focus trap helper ---------- */
  var lastFocus = null;
  function trap(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled]),input:not([type=hidden]):not(.hp),select,textarea,[tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && d.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && d.activeElement === last) { first.focus(); e.preventDefault(); }
  }

  /* ---------- mobile drawer ---------- */
  var drawer = $('#drawer');
  function openDrawer() {
    lastFocus = d.activeElement; drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    d.body.classList.add('no-scroll'); $$('[data-drawer-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () { var c = $('[data-drawer-close].burger', drawer); if (c) c.focus(); }, 50);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); d.body.classList.remove('no-scroll');
    $$('[data-drawer-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus) lastFocus.focus();
  }
  if (drawer) {
    $$('[data-drawer-open]').forEach(function (b) { b.addEventListener('click', openDrawer); });
    $$('[data-drawer-close]', drawer).forEach(function (b) { b.addEventListener('click', closeDrawer); });
    drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); trap($('.drawer__panel', drawer), e); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { if ((a.getAttribute('href') || '').indexOf('#') !== -1) closeDrawer(); }); });
  }

  /* ---------- lead modal ---------- */
  var modal = $('#lead-modal');
  function openModal(ctx) {
    if (!modal) return;
    closeDrawer();
    lastFocus = d.activeElement;
    var form = $('[data-lead-form]', modal);
    resetForm(form);
    form.setAttribute('data-context', ctx || '');
    var c = $('[data-lead-context]', modal);
    var showCtx = ctx && /^(Група|Філія|Курс|Тариф|Сертифікат|Акція)/.test(ctx);
    if (c) { c.textContent = showCtx ? ctx : ''; c.classList.toggle('is-shown', !!showCtx); }
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); d.body.classList.add('no-scroll');
    setTimeout(function () { var i = $('input[name=name]', modal); if (i) i.focus(); }, 80);
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); d.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }
  d.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lead]');
    if (t) { e.preventDefault(); openModal(t.getAttribute('data-lead')); }
  });
  if (modal) {
    $$('[data-modal-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
    modal.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); trap($('.modal__dialog', modal), e); });
  }

  /* ---------- phone mask: +38 (0XX) XXX-XX-XX ---------- */
  function digits(v) {
    v = (v || '').trim();
    var pre = v.indexOf('+38') !== -1;
    var x = v.replace('+38', '').replace(/\D/g, '');
    if (!pre && x.indexOf('380') === 0) x = x.slice(2);
    else if (x.indexOf('80') === 0 && x.length === 11) x = x.slice(1);
    if (x.indexOf('00') === 0) x = x.slice(1); // a 0 typed after the pre-filled "+38 (0"
    if (x && x[0] !== '0') x = '0' + x;
    return x.slice(0, 10);
  }
  function fmtPhone(v) {
    var x = digits(v); if (!x) return '';
    var o = '+38 (' + x.slice(0, 3);
    if (x.length >= 3) o += ') ' + x.slice(3, 6);
    if (x.length >= 6) o += '-' + x.slice(6, 8);
    if (x.length >= 8) o += '-' + x.slice(8, 10);
    return o;
  }
  $$('[data-phone]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      var atEnd = inp.selectionStart === inp.value.length;
      inp.value = fmtPhone(inp.value);
      if (atEnd) inp.setSelectionRange(inp.value.length, inp.value.length);
      inp.closest('.field').classList.remove('is-invalid');
    });
    inp.addEventListener('focus', function () {
      if (inp.value) return;
      inp.value = '+38 (0';
      setTimeout(function () { var n = inp.value.length; inp.setSelectionRange(n, n); }, 0);
    });
    inp.addEventListener('blur', function () { if (digits(inp.value).length <= 1) inp.value = ''; });
  });
  $$('input[name=name]').forEach(function (inp) {
    inp.addEventListener('input', function () { inp.closest('.field').classList.remove('is-invalid'); });
  });

  /* ---------- lead forms ---------- */
  function resetForm(form) {
    if (!form) return;
    form.classList.remove('is-sent', 'is-failed');
    var btn = $('button[type=submit]', form); if (btn) btn.classList.remove('is-loading');
  }
  function validate(form) {
    var ok = true;
    var name = $('input[name=name]', form), phone = $('input[name=phone]', form);
    var nv = (name.value || '').trim();
    if (nv.length < 2 || !/[A-Za-zА-Яа-яІіЇїЄєҐґ']/.test(nv)) { name.closest('.field').classList.add('is-invalid'); ok = false; }
    if (digits(phone.value).length !== 10) { phone.closest('.field').classList.add('is-invalid'); ok = false; }
    if (!ok) { var f = $('.is-invalid input', form); if (f) f.focus(); }
    return ok;
  }
  function send(data) {
    if (!LIVE || !CFG.endpoint) return new Promise(function (r) { setTimeout(function () { r('demo'); }, 600); });
    var body = new URLSearchParams(data).toString();
    return fetch(CFG.endpoint, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' },
      body: body
    }).then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return 'sent'; });
  }
  $$('[data-lead-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.remove('is-failed');
      if ($('.hp', form).value) return; // bot
      if (!validate(form)) return;
      var btn = $('button[type=submit]', form); btn.classList.add('is-loading');
      var parts = [form.getAttribute('data-source'), form.getAttribute('data-context')];
      var course = $('select[name=course]', form); if (course && course.value) parts.push('Курс: ' + course.value);
      var quizSummary = form.getAttribute('data-quiz'); if (quizSummary) parts.push(quizSummary);
      var data = {
        name: $('input[name=name]', form).value.trim(),
        phone: $('input[name=phone]', form).value,
        mailto: CFG.mailto,
        page: (parts.filter(Boolean).join(' | ') || 'Сайт') + ' — ' + d.title,
        link: location.href
      };
      send(data).then(function (mode) {
        form.classList.add('is-sent');
        var demo = $('[data-demo-note]', form); if (demo) demo.hidden = mode !== 'demo';
        try { if (w.gtag) w.gtag('event', 'generate_lead', { form: data.page }); if (w.dataLayer) w.dataLayer.push({ event: 'lead', form: data.page }); } catch (er) {}
        var ok = $('.form-ok', form); if (ok) { ok.setAttribute('tabindex', '-1'); ok.focus(); }
      }).catch(function () {
        form.classList.add('is-failed');
      }).then(function () { btn.classList.remove('is-loading'); });
    });
  });

  /* ---------- tabs (course chooser) ---------- */
  $$('[data-tabs]').forEach(function (root) {
    var tabs = $$('[role=tab]', root);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        var p = d.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ---------- horizontal sliders (reviews) ---------- */
  $$('[data-slider]').forEach(function (track) {
    var sec = track.closest('section');
    var btns = $$('[data-slide]', sec);
    function upd() {
      var max = track.scrollWidth - track.clientWidth - 4;
      btns.forEach(function (b) { var dir = +b.getAttribute('data-slide'); b.disabled = dir < 0 ? track.scrollLeft <= 4 : track.scrollLeft >= max; });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var card = track.firstElementChild; var step = card ? card.getBoundingClientRect().width + 18 : 320;
        track.scrollBy({ left: step * +b.getAttribute('data-slide'), behavior: 'smooth' });
      });
    });
    track.addEventListener('scroll', upd, { passive: true }); w.addEventListener('resize', upd); upd();
  });
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-review-more]');
    if (b) { var r = b.closest('.review'); r.classList.add('is-open'); b.remove(); }
  });

  /* ---------- SEO text expander ---------- */
  $$('[data-seo-toggle]').forEach(function (b) {
    var box = b.previousElementSibling;
    b.addEventListener('click', function () {
      var open = box.classList.toggle('is-open'); b.setAttribute('aria-expanded', open);
      b.firstChild.nodeValue = open ? 'Згорнути ' : 'Читати повністю ';
    });
  });

  /* ---------- branches: filter + search ---------- */
  $$('[data-branches]').forEach(function (root) {
    var items = $$('.branch', root), pills = $$('[data-bfilter]', root), input = $('[data-bsearch]', root), empty = $('[data-bempty]', root);
    var fmt = '';
    function apply() {
      var q = (input && input.value || '').trim().toLowerCase(), n = 0;
      items.forEach(function (it) {
        var show = (!fmt || it.getAttribute('data-format') === fmt) && (!q || it.getAttribute('data-search').indexOf(q) !== -1);
        it.hidden = !show; if (show) n++;
      });
      if (empty) empty.hidden = n !== 0;
    }
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        fmt = p.getAttribute('data-bfilter');
        pills.forEach(function (x) { x.setAttribute('aria-pressed', x === p); }); apply();
      });
    });
    if (input) input.addEventListener('input', apply);
  });

  /* ---------- groups filter ---------- */
  $$('.groups__filter').forEach(function (bar) {
    var list = bar.nextElementSibling, pills = $$('[data-gfilter]', bar);
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        var v = p.getAttribute('data-gfilter');
        pills.forEach(function (x) { x.setAttribute('aria-pressed', x === p); });
        $$('.group', list).forEach(function (g) { g.hidden = v && g.getAttribute('data-gbranch') !== v; });
      });
    });
  });

  /* ---------- lazy video (YouTube) ---------- */
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-yt]');
    if (!b) return;
    var id = b.getAttribute('data-yt'), box = b.closest('.video');
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="Відео" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });

  /* ---------- lazy map ---------- */
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-map]');
    if (!b) return;
    var box = b.closest('.map-embed');
    box.innerHTML = '<iframe src="' + b.getAttribute('data-map') + '" title="Мапа" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  });

  /* ---------- course picker (quiz) ---------- */
  $$('[data-quiz]').forEach(function (root) {
    var dataEl = $('[data-quiz-data]', root); if (!dataEl) return;
    var DATA = JSON.parse(dataEl.textContent);
    var steps = $$('[data-step]', root), bars = $$('.quiz__progress i', root), back = $('[data-quiz-back]', root);
    var ans = {}, history = [1];
    function show(n) {
      steps.forEach(function (s) { s.hidden = +s.getAttribute('data-step') !== n; });
      bars.forEach(function (b, i) { b.classList.toggle('is-done', i < n); });
      back.hidden = n === 1;
      if (n === 2) {
        var br = ans.cat === 'b' ? 'b' : ans.cat === 'skills' ? 'skills' : 'moto';
        $$('[data-branch]', root).forEach(function (x) { x.hidden = x.getAttribute('data-branch') !== br; });
      }
    }
    function recs() {
      var m = DATA.map, list = [];
      if (ans.cat === 'b') { list = (m.b[ans.theory] || m.b.any).slice(); if (ans.gear && m.gear[ans.gear]) list.push(m.gear[ans.gear]); }
      else if (ans.cat === 'skills') { list = (m.skills[ans.goal] || m.skills.extra).slice(); if (ans.gear && m.gear[ans.gear]) list.push(m.gear[ans.gear]); }
      else if (ans.cat === 'pro') list = ['instructors', 'corporate', 'retraining'];
      else list = (m[ans.cat] || []).slice();
      var seen = {};
      return list.filter(function (s) { if (seen[s] || !DATA.courses[s]) return false; seen[s] = 1; return true; }).slice(0, 3);
    }
    function finish() {
      var html = recs().map(function (s) {
        var c = DATA.courses[s];
        var href = c.u;
        return '<div class="quiz__rec"><div><b>' + c.t + '</b><span>' + (c.p || 'Вартість — на консультації') + '</span></div><a href="' + href + '">Детальніше →</a></div>';
      }).join('');
      $('[data-quiz-result]', root).innerHTML = html;
      var labels = $$('.quiz__opt[aria-pressed=true]', root).map(function (b) { return b.querySelector('span:last-child').firstChild.nodeValue.trim(); });
      $('[data-lead-form]', root).setAttribute('data-quiz', 'Відповіді: ' + labels.join(', '));
      go(4);
    }
    function go(n) { history.push(n); show(n); var q = $('[data-step="' + n + '"] .quiz__q, [data-step="' + n + '"] .quiz__hint', root); if (q) { q.setAttribute('tabindex', '-1'); q.focus({ preventScroll: true }); } }
    $$('.quiz__opt', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var q = b.getAttribute('data-q'), v = b.getAttribute('data-v');
        ans[q] = v;
        $$('.quiz__opt[data-q="' + q + '"]', root).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        setTimeout(function () {
          if (q === 'cat') { if (v === 'pro') finish(); else go(2); }
          else if (q === 'theory' || q === 'goal') go(3);
          else if (q === 'exp') finish();
          else if (q === 'gear') finish();
        }, 180);
      });
    });
    back.addEventListener('click', function () { history.pop(); var n = history[history.length - 1] || 1; show(n); });
    show(1);
  });

  /* ---------- reveal on scroll ---------- */
  var rev = $$('.reveal');
  if ('IntersectionObserver' in w && rev.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rev.forEach(function (el) { io.observe(el); });
  } else rev.forEach(function (el) { el.classList.add('is-in'); });

  /* ---------- call tracking hook ---------- */
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"]');
    if (a) try { if (w.gtag) w.gtag('event', 'click_call'); if (w.dataLayer) w.dataLayer.push({ event: 'click_call' }); } catch (er) {}
  });
})();
