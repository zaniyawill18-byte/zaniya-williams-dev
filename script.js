const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const image = gallery.querySelector('[data-gallery-image]');
  const caption = gallery.querySelector('[data-gallery-caption]');
  const controls = [...gallery.querySelectorAll('.gallery-thumbnails button')];
  const nextButton = gallery.querySelector('[data-gallery-next]');

  const showScreen = (control) => {
    image.style.opacity = '0';
    window.setTimeout(() => {
      image.src = control.dataset.src;
      image.alt = control.dataset.alt;
      caption.textContent = control.dataset.caption;
      image.style.opacity = '1';
    }, 120);

    controls.forEach((item) => {
      const isActive = item === control;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
  };

  controls.forEach((control) => {
    control.addEventListener('click', () => showScreen(control));
  });

  nextButton.addEventListener('click', () => {
    const currentIndex = controls.findIndex((control) => control.classList.contains('active'));
    showScreen(controls[(currentIndex + 1) % controls.length]);
  });
});
