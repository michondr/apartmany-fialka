/* Apartmány Fialka — interface behaviour */
(() => {
  'use strict';

  const doc = document.documentElement;
  const body = document.body;

  /* ---------------------------------------------------------------- language */
  const META = {
    cs: {
      title: 'Apartmány Fialka — útulné ubytování v Kašperských Horách na Šumavě',
      desc: 'Dva apartmány v Kašperských Horách na Šumavě. Plně vybavená kuchyně, Wi-Fi zdarma, pár minut od hradu Kašperk a sjezdovky.',
      locale: 'cs_CZ'
    },
    en: {
      title: 'Apartmány Fialka — a cozy stay in Kašperské Hory, Šumava',
      desc: 'Two apartments in Kašperské Hory, Šumava. Fully equipped kitchen, free Wi-Fi, minutes from Kašperk Castle and the ski slope.',
      locale: 'en_GB'
    }
  };

  const langButtons = [...document.querySelectorAll('.lang-btn')];
  const shots = [...document.querySelectorAll('.shot-btn')];
  let lang = 'cs';

  /* shared UI state */
  let lightboxOpen = false;
  let index = 0;
  let lastFocus = null;

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbCount = document.getElementById('lb-count');
  const lbPrev = lightbox ? lightbox.querySelector('.lb-prev') : null;
  const lbNext = lightbox ? lightbox.querySelector('.lb-next') : null;
  const lbClose = lightbox ? lightbox.querySelector('.lb-close') : null;


  const captionOf = (el) => (lang === 'en' ? el.dataset.captionEn : el.dataset.captionCs);

  function applyLang(next, persist) {
    lang = next === 'en' ? 'en' : 'cs';
    body.classList.toggle('lang-cs', lang === 'cs');
    body.classList.toggle('lang-en', lang === 'en');
    doc.lang = lang;

    langButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));

    document.title = META[lang].title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[lang].desc);
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute('content', META[lang].locale);

    document.querySelectorAll('[data-booking-href]').forEach((a) => {
      a.href = lang === 'en'
        ? a.dataset.bookingHrefEn || a.dataset.bookingHref
        : a.dataset.bookingHref;
    });

    document.querySelectorAll('img[data-alt-cs]').forEach((img) => {
      img.alt = lang === 'en' ? img.dataset.altEn : img.dataset.altCs;
    });

    shots.forEach((btn) => {
      btn.setAttribute('aria-label', (lang === 'en' ? 'Enlarge: ' : 'Zvětšit: ') + captionOf(btn));
    });

    if (lbClose) lbClose.setAttribute('aria-label', lang === 'en' ? 'Close' : 'Zavřít');
    if (lbPrev) lbPrev.setAttribute('aria-label', lang === 'en' ? 'Previous photo' : 'Předchozí fotografie');
    if (lbNext) lbNext.setAttribute('aria-label', lang === 'en' ? 'Next photo' : 'Další fotografie');
    if (lightbox) lightbox.setAttribute('aria-label', lang === 'en' ? 'Photo viewer' : 'Prohlížeč fotografií');
    document.querySelectorAll('[data-label-cs]').forEach((el) => {
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.labelEn : el.dataset.labelCs);
    });
    document.querySelectorAll('[data-title-cs]').forEach((el) => {
      el.setAttribute('title', lang === 'en' ? el.dataset.titleEn : el.dataset.titleCs);
    });
    const tel = document.querySelector('.mobile-bar-tel');
    if (tel) tel.setAttribute('aria-label', lang === 'en' ? 'Call +420 723 215 859' : 'Zavolat +420 723 215 859');

    if (lightboxOpen) renderSlide(index);

    if (persist) {
      try { localStorage.setItem('fialka-lang', lang); } catch (e) { /* private mode */ }
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang, true));
  });

  let stored = 'cs';
  try { stored = localStorage.getItem('fialka-lang') || 'cs'; } catch (e) { /* private mode */ }
  applyLang(stored, false);

  /* ------------------------------------------------------------ mobile drawer */
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const menuQuery = window.matchMedia('(min-width: 1024px)');

  function openMenu() {
    if (!drawer || !burger) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('inert');
    burger.setAttribute('aria-expanded', 'true');
    body.classList.add('is-locked');
    const first = drawer.querySelector('a');
    if (first) first.focus({ preventScroll: true });
  }

  function closeMenu(returnFocus) {
    if (!drawer || !burger) return;
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('inert', '');
    burger.setAttribute('aria-expanded', 'false');
    if (!lightboxOpen) body.classList.remove('is-locked');
    if (returnFocus) burger.focus({ preventScroll: true });
  }

  if (burger && drawer) {
    burger.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) closeMenu(true);
      else openMenu();
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });
    menuQuery.addEventListener('change', (e) => { if (e.matches) closeMenu(false); });
  }

  /* ---------------------------------------------------------------- sticky head */
  const head = document.getElementById('site-head');
  const hero = document.getElementById('top');
  const bar = document.getElementById('mobile-bar');
  const contact = document.getElementById('contact');
  let contactInView = false;
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (head) head.classList.toggle('is-scrolled', y > 6);
      if (bar && hero) {
        const past = y > hero.offsetHeight * 0.55;
        bar.classList.toggle('is-on', past && !contactInView);
      }
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  if (contact && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      contactInView = entries[0].isIntersecting;
      if (contactInView && bar) bar.classList.remove('is-on');
    }, { rootMargin: '0px 0px -30% 0px' }).observe(contact);
  }

  /* ----------------------------------------------------------------- lightbox */
  const slides = shots.map((btn) => {
    const img = btn.querySelector('img');
    return {
      full: btn.dataset.full || btn.getAttribute('href'),
      captionCs: btn.dataset.captionCs || '',
      captionEn: btn.dataset.captionEn || '',
      altCs: img ? img.dataset.altCs || img.alt : '',
      altEn: img ? img.dataset.altEn || img.alt : ''
    };
  });

  function renderSlide(i) {
    const slide = slides[i];
    if (!slide || !lbImg) return;
    lbImg.src = slide.full;
    lbImg.alt = lang === 'en' ? slide.altEn : slide.altCs;
    if (lbCap) lbCap.textContent = lang === 'en' ? slide.captionEn : slide.captionCs;
    if (lbCount) lbCount.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');

    [i - 1, i + 1].forEach((n) => {
      const s = slides[(n + slides.length) % slides.length];
      if (s) { const pre = new Image(); pre.src = s.full; }
    });
  }

  function openLightbox(i, trigger) {
    if (!lightbox || !slides.length) return;
    lastFocus = trigger || document.activeElement;
    index = (i + slides.length) % slides.length;
    renderSlide(index);
    lightbox.hidden = false;
    lightboxOpen = true;
    body.classList.add('is-locked');
    if (lbClose) lbClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightbox || !lightboxOpen) return;
    lightbox.hidden = true;
    lightboxOpen = false;
    if (!drawer || !drawer.classList.contains('is-open')) body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function step(dir) {
    index = (index + dir + slides.length) % slides.length;
    renderSlide(index);
  }

  shots.forEach((btn, i) => {
    btn.addEventListener('click', (e) => {
      if (!lightbox) return;
      e.preventDefault();
      openLightbox(i, btn);
    });
  });

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => step(-1));
    if (lbNext) lbNext.addEventListener('click', () => step(1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxOpen) closeLightbox();
      else if (drawer && drawer.classList.contains('is-open')) closeMenu(true);
      return;
    }
    if (lightboxOpen) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'Tab') {
        const focusables = [lbClose, lbPrev, lbNext].filter(Boolean);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  });

  onScroll();
})();
