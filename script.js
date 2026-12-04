const navToggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');
const header = document.querySelector('[data-header]');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

function setMenu(open) {
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.querySelector('.sr-only').textContent = open ? 'Close navigation' : 'Open navigation';
  nav.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const galleries = {
  kinetrix: {
    title: 'Kinetrix Arm UI',
    images: [
      { src: 'assets/projects/kinetrix-dashboard-ui.png', caption: 'Control dashboard' },
      { src: 'assets/projects/kinetrix-manual-ui.png', caption: 'Manual control' },
      { src: 'assets/projects/kinetrix-autonomous-ui.png', caption: 'Autonomous control' },
      { src: 'assets/projects/kinetrix-welder-ui.png', caption: 'Autonomous welder control' }
    ]
  },
  neurogoru: {
    title: 'NeuroGoru UI',
    images: [
      { src: 'assets/projects/neurogoru-dashboard-ui.jpg', caption: 'Live telemetry dashboard' },
      { src: 'assets/projects/neurogoru-map-ui.png', caption: 'GPS map and virtual fence' },
      { src: 'assets/projects/neurogoru-alerts-ui.png', caption: 'Alerts view' },
      { src: 'assets/projects/neurogoru-history-ui.png', caption: 'Telemetry history' },
      { src: 'assets/projects/neurogoru-hardware.jpg', caption: 'Hardware prototype' }
    ]
  }
};

const galleryDialog = document.querySelector('[data-gallery-dialog]');
const galleryImage = document.querySelector('[data-gallery-image]');
const galleryTitle = document.querySelector('[data-gallery-title]');
const galleryCaption = document.querySelector('[data-gallery-caption]');
const galleryCount = document.querySelector('[data-gallery-count]');
const galleryThumbnails = document.querySelector('[data-gallery-thumbnails]');
let activeGallery;
let activeImageIndex = 0;

function showGalleryImage(index) {
  const images = activeGallery.images;
  activeImageIndex = (index + images.length) % images.length;
  const image = images[activeImageIndex];
  galleryImage.src = image.src;
  galleryImage.alt = `${activeGallery.title}: ${image.caption}`;
  galleryCaption.textContent = image.caption;
  galleryCount.textContent = `${activeImageIndex + 1} / ${images.length}`;
  [...galleryThumbnails.children].forEach((thumbnail, thumbnailIndex) => {
    thumbnail.classList.toggle('active', thumbnailIndex === activeImageIndex);
    thumbnail.setAttribute('aria-current', thumbnailIndex === activeImageIndex ? 'true' : 'false');
  });
}

function openGallery(name) {
  activeGallery = galleries[name];
  galleryTitle.textContent = activeGallery.title;
  galleryThumbnails.replaceChildren();
  activeGallery.images.forEach((image, index) => {
    const button = document.createElement('button');
    button.className = 'gallery-thumbnail';
    button.type = 'button';
    button.setAttribute('aria-label', `Show ${image.caption}`);
    const thumbnail = document.createElement('img');
    thumbnail.src = image.src;
    thumbnail.alt = '';
    button.append(thumbnail);
    button.addEventListener('click', () => showGalleryImage(index));
    galleryThumbnails.append(button);
  });
  showGalleryImage(0);
  galleryDialog.showModal();
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('[data-gallery]').forEach((button) => {
  button.addEventListener('click', () => openGallery(button.dataset.gallery));
});
document.querySelector('[data-gallery-close]').addEventListener('click', () => galleryDialog.close());
document.querySelector('[data-gallery-previous]').addEventListener('click', () => showGalleryImage(activeImageIndex - 1));
document.querySelector('[data-gallery-next]').addEventListener('click', () => showGalleryImage(activeImageIndex + 1));
galleryDialog.addEventListener('click', (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});
galleryDialog.addEventListener('close', () => {
  document.body.style.overflow = '';
});
galleryDialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showGalleryImage(activeImageIndex - 1);
  if (event.key === 'ArrowRight') showGalleryImage(activeImageIndex + 1);
});
