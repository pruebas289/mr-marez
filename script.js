/* ============ MR. MAREZ ============ */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Año dinámico ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Preloader ---- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hide'), 600);
  });
  // fallback por si load tarda
  setTimeout(() => preloader && preloader.classList.add('hide'), 3500);

  /* ---- Navbar scroll ---- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    const toTop = document.getElementById('toTop');
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menú móvil ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // overlay
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  const closeMenu = () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('show');
    document.body.classList.remove('no-scroll');
    navToggle.setAttribute('aria-label', 'Abrir menú');
  };
  const openMenu = () => {
    navToggle.classList.add('open');
    navLinks.classList.add('open');
    overlay.classList.add('show');
    document.body.classList.add('no-scroll');
    navToggle.setAttribute('aria-label', 'Cerrar menú');
  };

  navToggle.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay.addEventListener('click', closeMenu);
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---- Tabs del menú ---- */
  const tabs = document.querySelectorAll('.tab');
  const dishes = document.querySelectorAll('.dish');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;

      dishes.forEach(dish => {
        const match = cat === 'todos' || dish.dataset.cat === cat;
        dish.classList.toggle('hide', !match);
        if (match) {
          dish.style.animation = 'none';
          void dish.offsetWidth;
          dish.style.animation = 'fadeInUp .5s ease forwards';
        }
      });
    });
  });

  /* ---- Animación fadeInUp dinámica ---- */
  const style = document.createElement('style');
  style.textContent = `@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}`;
  document.head.appendChild(style);

  /* ---- Reveal on scroll ---- */
  const reveals = document.querySelectorAll('.section-head, .dish, .feature, .testi, .g-item, .about-image, .info-card, .map-wrap');
  reveals.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---- Scroll suave para anchors (fallback) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- Botón back to top ---- */
  const toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

});