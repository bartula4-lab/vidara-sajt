{
  document.documentElement.classList.remove('no-js');

  // Mobilni meni
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  // Godina u podnožju
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Današnji dan u radnom vremenu
  const today = new Date().getDay();
  document.querySelectorAll(`.hours tr[data-day="${today}"]`).forEach(tr => tr.classList.add('today'));

  // Skroler kolekcije
  const rail = document.querySelector('.rail');
  if (rail) {
    const step = dir => {
      const card = rail.querySelector('.frame-card');
      const w = card ? card.getBoundingClientRect().width + 24 : rail.clientWidth * .8;
      rail.scrollBy({ left: dir * w, behavior: 'smooth' });
    };
    document.querySelectorAll('[data-rail]').forEach(b => b.addEventListener('click', () => step(Number(b.dataset.rail))));
    rail.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  // Pojavljivanje pri skrolovanju
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // Forma za zakazivanje (do povezivanja sa servisom za slanje samo potvrđuje unos)
  const form = document.getElementById('forma');
  if (form) {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ime = form.ime.value.trim(), tel = form.telefon.value.trim();
      msg.classList.add('show');
      if (!ime || !tel) {
        msg.textContent = 'Molimo upišite ime i broj telefona da bismo mogli da vas pozovemo.';
        (ime ? form.telefon : form.ime).focus();
        return;
      }
      // TODO pri hostovanju: povezati sa servisom za slanje (npr. Formspree, Netlify Forms ili PHP mail).
      msg.textContent = `Hvala, ${ime}. Ovo je pregled sajta, pa upit još nije poslat. Kada sajt bude objavljen, forma će stizati direktno u radnju.`;
    });
  }
}
