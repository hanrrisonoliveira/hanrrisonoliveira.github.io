{
  document.getElementById('year').textContent = new Date().getFullYear();

  // ---------- Copiar e-mail ----------
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copiado ✓';
      btn.classList.add('is-done');
    } catch {
      window.location.href = 'mailto:' + btn.dataset.copy;
      return;
    }
    setTimeout(() => { btn.textContent = 'Copiar'; btn.classList.remove('is-done'); }, 2000);
  }));

  // ---------- Escada de carreira: cada degrau um pouco mais alto que o anterior ----------
  const stairs = document.querySelector('.stairs');
  if (stairs) {
    const STEP_RISE = 40;
    const layoutStairs = () => {
      const steps = [...stairs.querySelectorAll('.step')];
      steps.forEach(st => { st.style.minHeight = ''; });
      if (window.matchMedia('(max-width: 900px)').matches) return;
      let prev = 0;
      steps.forEach((st, i) => {
        const h = Math.max(st.offsetHeight, i ? prev + STEP_RISE : 0);
        st.style.minHeight = h + 'px';
        prev = h;
      });
    };
    new ResizeObserver(layoutStairs).observe(stairs);
    document.fonts?.ready.then(layoutStairs);
  }

  // ---------- Animação de entrada ao rolar ----------
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ---------- Filtro de projetos ----------
  const filters = document.querySelectorAll('.filter');
  const repos = document.querySelectorAll('.repo');
  filters.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    repos.forEach(r => { r.hidden = f !== 'all' && !r.dataset.cat.split(' ').includes(f); });
    const repoGallery = document.getElementById('repos');
    repoGallery.scrollTo({ left: 0 });
    repoGallery.dispatchEvent(new Event('scroll'));
  }));

  // ---------- Carrosséis (cases e projetos) ----------
  document.querySelectorAll('.gallery__controls').forEach(controls => {
    const gallery = document.getElementById(controls.dataset.gallery);
    if (!gallery) return;
    const [prev, next] = controls.querySelectorAll('.arrow');
    const step = () => {
      const card = [...gallery.children].find(c => !c.hidden);
      return card ? card.getBoundingClientRect().width + 20 : 400;
    };
    [prev, next].forEach(btn => btn.addEventListener('click', () => {
      gallery.scrollBy({ left: step() * Number(btn.dataset.dir), behavior: 'smooth' });
    }));
    const update = () => {
      const max = gallery.scrollWidth - gallery.clientWidth - 2;
      prev.disabled = gallery.scrollLeft <= 2;
      next.disabled = gallery.scrollLeft >= max;
    };
    gallery.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(gallery);
  });
}
