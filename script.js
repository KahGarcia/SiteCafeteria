// Menu mobile
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Fecha o menu ao clicar em um link (mobile)
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// Animação suave ao rolar (reveal)
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// ---------- GALERIA: filtros por categoria ----------
const tabBtns = document.querySelectorAll('.tab-btn');
const galleryCards = document.querySelectorAll('.gallery-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    galleryCards.forEach(card => {
      const show = filter === 'todos' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

// ---------- GALERIA: lightbox ----------
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = card.dataset.caption || img.alt;
      lightbox.classList.add('is-open');
    });
  });

  const closeLightbox = () => lightbox.classList.remove('is-open');
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ---------- CONTATO: formulário (simulação) ----------
const contatoForm = document.getElementById('contatoForm');
if (contatoForm) {
  const formMsg = document.getElementById('formMsg');
  contatoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.classList.add('is-visible');
    contatoForm.reset();
    setTimeout(() => formMsg.classList.remove('is-visible'), 5000);
  });
}

// ---------- HUMOR DO DIA ----------
const moodBtns = document.querySelectorAll('.mood-btn');
const moodResult = document.getElementById('moodResult');
moodBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    moodBtns.forEach(b => b.classList.remove('is-picked'));
    btn.classList.add('is-picked');
    if (moodResult) moodResult.textContent = btn.dataset.mood;
  });
});
