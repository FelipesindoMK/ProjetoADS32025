// ===========================
//   DERMIS — script.js v4
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll ──────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // ── Hamburger ──────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.mob-link').forEach(l => {
    l.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Fade-in on scroll ──────────────────────────
  const fadeEls = document.querySelectorAll('.fade-in');
  const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  fadeEls.forEach(el => fadeObs.observe(el));

  // ── Smooth scroll ──────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
      }
    });
  });

  // ── Estilo pills ───────────────────────────────
  document.querySelectorAll('.estilo-pill').forEach(p => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.estilo-pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
    });
  });

  // ── Filtros de ebooks ──────────────────────────
  const filtros = document.querySelectorAll('.filtro-pill');
  const ebookCards = document.querySelectorAll('.ebook-card');

  function filterEbooks(tipo) {
    ebookCards.forEach(card => {
      const cat = card.querySelector('.ebook-cat')?.textContent.toLowerCase() || '';
      const isFree = !!card.querySelector('.free-text');
      const isPremium = card.classList.contains('destaque');
      let show = true;

      if (tipo === 'gratuitos') show = isFree;
      else if (tipo === 'ebooks') show = !isFree && !isPremium;
      else if (tipo === 'apostilas completas') show = isPremium;
      else if (tipo === 'ofício') show = cat.includes('ofício');
      else if (tipo === 'segurança') show = cat.includes('segurança');
      else if (tipo === 'técnica') show = cat.includes('técnica');
      else show = true; // todos

      card.style.display = show ? '' : 'none';
    });
  }

  filtros.forEach(f => {
    f.addEventListener('click', () => {
      filtros.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      filterEbooks(f.textContent.trim().toLowerCase());
    });
  });

  // ── Toast ──────────────────────────────────────
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3500);
  }

  // ── Lead forms ─────────────────────────────────
  function handleForm(formId, successId, toastMsg) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value.trim();
      if (!email) return;
      const leads = JSON.parse(localStorage.getItem('dermis_leads') || '[]');
      if (!leads.some(l => l.email === email)) {
        leads.push({ email, source: formId, ts: new Date().toISOString() });
        localStorage.setItem('dermis_leads', JSON.stringify(leads));
      }
      form.style.display = 'none';
      const s = document.getElementById(successId);
      if (s) s.style.display = 'block';
      showToast(toastMsg);
    });
  }

  handleForm('mainLeadForm', 'mainLeadSuccess', '✓ Acesso enviado! Bem-vindo ao Dermis.');
  handleForm('especialistasForm', 'especialistasSuccess', '✓ Te avisamos no lançamento!');

  // Acesso via console: dermisLeads()
  window.dermisLeads = () => {
    const leads = JSON.parse(localStorage.getItem('dermis_leads') || '[]');
    console.table(leads); return leads;
  };

  // ── Parallax leve nos rings do hero ───────────
  window.addEventListener('scroll', () => {
    const rings = document.querySelectorAll('.ring');
    const sy = window.scrollY;
    rings.forEach((r, i) => {
      const speed = [0.12, 0.08, 0.16][i] || 0.1;
      r.style.transform = `translateY(${sy * speed}px)`;
    });
  }, { passive: true });

});
