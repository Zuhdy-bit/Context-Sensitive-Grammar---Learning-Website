// Navigasi dan animasi masuk ketika konten halaman 2/3 terlihat.
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Reveal bertahap saat pengguna menggulir halaman.
const motionTargets = document.querySelectorAll(
  '.page-hero > div, .content-section, .content-section .info-card, .content-section .formula-box, .content-section .callout, .content-section .step-list li, .content-section .reference-list article, .author-card, footer'
);
motionTargets.forEach((el, index) => {
  el.classList.add('page-motion');
  if (el.matches('.info-card, .step-list li, .reference-list article')) {
    el.classList.add(`page-motion-delay-${(index % 3) + 1}`);
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  motionTargets.forEach(el => observer.observe(el));
} else {
  motionTargets.forEach(el => el.classList.add('motion-visible'));
}
