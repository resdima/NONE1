// Shared by every page. No framework, no build. Loaded with `defer`.
(() => {
  document.documentElement.classList.add('js');

  // Menu button (phones): aria-expanded, Esc closes, focus returns to the button
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Yopish' : 'Menyu'; };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  }

  // Reveal on view (content stays visible without JS)
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Map: load the embed only when asked (privacy and speed)
  document.querySelectorAll('[data-map-src]').forEach(b => b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = b.dataset.mapSrc; f.title = b.dataset.mapTitle || 'Xarita'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    b.parentElement.replaceChildren(f);
  }));

  // Booking form: Formspree (or any POST endpoint). Real messages; nothing pretends to be sent.
  const form = document.querySelector('form.book');
  if (form) {
    const status = form.querySelector('.form-status'), send = form.querySelector('[type=submit]');
    const inD = form.elements.checkin, outD = form.elements.checkout;
    if (inD && outD) {
      const today = new Date().toISOString().slice(0, 10); inD.min = today; outD.min = today;
      inD.addEventListener('change', () => { outD.min = inD.value || today; if (outD.value && outD.value <= inD.value) outD.value = ''; });
    }
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) { status.className = 'form-status err'; status.textContent = "Belgilangan maydonlarni toʻldiring."; return; }
      if (form.action.includes('REPLACE_')) { status.className = 'form-status err'; status.textContent = "Forma hali ulanmagan: egasi Formspree ID qoʻyishi kerak. Hozircha Telegram yoki telefon orqali yozing."; return; }
      send.disabled = true; status.className = 'form-status'; status.textContent = 'Yuborilmoqda…';
      try {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        form.reset(); status.className = 'form-status ok'; status.textContent = "Rahmat! Soʻrovingiz yetib keldi, REPLACE_REPLY_TIME ichida javob beramiz.";
      } catch { status.className = 'form-status err'; status.textContent = "Yuborilmadi. Internetni tekshiring yoki Telegram orqali yozing."; }
      finally { send.disabled = false; }
    });
  }
})();
