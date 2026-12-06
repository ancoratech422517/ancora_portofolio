import './style.css';

const downloadUrl = 'https://drive.usercontent.google.com/download?export=download&confirm=t&id=1yJ70TrjIilj9wB9OS18hYN-E4KeaXh9v';
const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('[data-download]').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    clearTimeout(toastTimer);
    toast?.classList.add('show');
    toastTimer = window.setTimeout(() => toast?.classList.remove('show'), 4300);
    window.location.assign(downloadUrl);
  });
});

const masthead = document.querySelector('.masthead');
const menuButton = document.querySelector('.menu-button');
menuButton?.addEventListener('click', () => {
  const open = masthead.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  masthead?.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

document.querySelectorAll('.step-row').forEach((row) => row.addEventListener('click', () => {
  document.querySelectorAll('.step-row').forEach((item) => item.classList.remove('active'));
  row.classList.add('active');
}));

const galleryImages = Array.from({ length: 14 }, (_, index) => `/assets/screen-${String(index + 1).padStart(2, '0')}.png`);
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCount = document.querySelector('.lightbox-count');
let activeImage = 0;
const renderLightbox = () => {
  lightboxImage.src = galleryImages[activeImage];
  lightboxImage.alt = `Ecrã ${activeImage + 1} da aplicação Âncora Ecommerce`;
  lightboxCount.textContent = `${String(activeImage + 1).padStart(2, '0')} / ${String(galleryImages.length).padStart(2, '0')}`;
};
const openLightbox = (index) => {
  activeImage = index;
  renderLightbox();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};
const closeLightbox = () => {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};
document.querySelectorAll('[data-lightbox]').forEach((button) => button.addEventListener('click', () => openLightbox(Number(button.dataset.lightbox))));
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev')?.addEventListener('click', () => { activeImage = (activeImage - 1 + galleryImages.length) % galleryImages.length; renderLightbox(); });
document.querySelector('.lightbox-next')?.addEventListener('click', () => { activeImage = (activeImage + 1) % galleryImages.length; renderLightbox(); });
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('is-open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') { activeImage = (activeImage + 1) % galleryImages.length; renderLightbox(); }
  if (event.key === 'ArrowLeft') { activeImage = (activeImage - 1 + galleryImages.length) % galleryImages.length; renderLightbox(); }
});
