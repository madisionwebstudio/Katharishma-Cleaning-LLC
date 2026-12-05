/* Katharisma Cleaning: site behaviour. No dependencies, ~4 KB. */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  /* ---- Analytics: one delegated listener, one event per click ----
     Elements opt in with data-track="<event_name>". GA4 event names:
     phone_click, email_click, booking_click, quote_cta_click.
     generate_lead fires once on /thank-you/ after a real form submit. */
  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  d.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    track(el.getAttribute('data-track'), {
      link_text: (el.textContent || '').trim().slice(0, 60),
      link_url: el.getAttribute('href') || '',
      page_location_path: location.pathname
    });
  });

  /* ---- Mobile navigation ---- */
  var menuBtn = d.querySelector('.menu-btn');
  var nav = d.getElementById('site-nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    d.body.classList.toggle('nav-open', open);
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }
  d.querySelectorAll('.nav__toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'));
    });
  });

  /* ---- Forms: validation with clear inline messages ---- */
  var today = new Date();
  var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  d.querySelectorAll('[data-min-today]').forEach(function (i) { i.min = iso; });

  function msgFor(input) {
    var v = input.validity;
    if (v.valueMissing) return input.tagName === 'SELECT' ? 'Please choose an option.' : 'This field is required.';
    if (input.type === 'email' && v.typeMismatch) return 'Please enter a valid email address.';
    if (input.name === 'zip') return 'Please enter a 5-digit ZIP code.';
    if (input.type === 'tel') return 'Please enter a valid phone number.';
    if (input.type === 'file') return 'Please attach your CV (PDF or Word, max 8 MB).';
    if (v.rangeUnderflow) return 'Please choose a future date.';
    return 'Please check this field.';
  }
  function showError(input, show) {
    var field = input.closest('.field');
    if (!field) return;
    var err = field.querySelector('.field__err');
    if (show) {
      if (!err) {
        err = d.createElement('p');
        err.className = 'field__err';
        err.id = input.id + '-err';
        field.appendChild(err);
      }
      err.textContent = msgFor(input);
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', err.id);
      field.classList.add('is-invalid');
    } else if (err) {
      err.remove();
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      field.classList.remove('is-invalid');
    }
  }
  function checkFile(input) {
    if (input.type !== 'file' || !input.files || !input.files[0]) return;
    input.setCustomValidity(input.files[0].size > 8 * 1024 * 1024 ? 'too big' : '');
  }

  d.querySelectorAll('form[novalidate]').forEach(function (form) {
    var started = false;
    form.addEventListener('input', function (e) {
      if (!started && form.dataset.trackForm) { started = true; track('form_start_' + form.dataset.trackForm); }
      checkFile(e.target);
      if (e.target.closest('.field.is-invalid')) showError(e.target, !e.target.checkValidity());
    });
    form.addEventListener('change', function (e) { checkFile(e.target); });
    form.addEventListener('submit', function (e) {
      var fields = form.querySelectorAll('input:not([type=hidden]):not([name=company_website]), select, textarea');
      var firstBad = null;
      fields.forEach(function (f) {
        checkFile(f);
        var bad = !f.checkValidity();
        showError(f, bad);
        if (bad && !firstBad) firstBad = f;
      });
      var summary = form.querySelector('.qform__error');
      if (firstBad) {
        e.preventDefault();
        if (summary) summary.hidden = false;
        firstBad.focus();
        return;
      }
      if (summary) summary.hidden = true;
      try { sessionStorage.setItem('kc_lead', form.dataset.trackForm || 'form'); } catch (err) {}
      var btn = form.querySelector('[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    });
  });

  /* ---- Conversion: fire generate_lead once, only after a real submit ---- */
  if (d.body.classList.contains('page-thanks')) {
    var kind = null;
    try { kind = sessionStorage.getItem('kc_lead'); sessionStorage.removeItem('kc_lead'); } catch (err) {}
    if (kind) track(kind === 'job' ? 'job_application' : 'generate_lead', { form_name: kind });
    // Completed Launch27 booking redirected here as /thank-you/?booked=1 (fires once per session).
    if (/[?&]booked=1/.test(location.search)) {
      var seen = null;
      try { seen = sessionStorage.getItem('kc_booked'); sessionStorage.setItem('kc_booked', '1'); } catch (err) {}
      if (!seen) track('booking_complete');
    }
  }

  /* ---- "Which cleaning do I need?" guide ---- */
  d.querySelectorAll('[data-guide]').forEach(function (g) {
    var wrap = g.closest('.guide');
    var q2 = g.querySelector('[data-guide-q2]');
    wrap.classList.add('is-js');
    g.addEventListener('change', function () {
      var home = g.querySelector('[name=g-home]:checked');
      var last = g.querySelector('[name=g-last]:checked');
      q2.hidden = !home || home.value !== 'furnished';
      var pick = !home ? null : home.value === 'empty' ? 'move' : last ? (last.value === 'recent' ? 'standard' : 'deep') : null;
      wrap.querySelectorAll('[data-res]').forEach(function (r) { r.classList.toggle('is-pick', r.getAttribute('data-res') === pick); });
      wrap.classList.toggle('has-pick', !!pick);
      if (pick) track('guide_result', { result: pick });
    });
  });

  /* ---- Footer year ---- */
  d.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = today.getFullYear(); });

  /* ---- Subtle reveal ---- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    d.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    d.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
