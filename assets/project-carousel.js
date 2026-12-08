const carousel = document.getElementById('project-cards');
const previous = document.querySelector('[data-carousel="previous"]');
const next = document.querySelector('[data-carousel="next"]');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
function updateControls() {
  previous.disabled = carousel.scrollLeft <= 2;
  next.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;
}
function move(direction) {
  const cards = carousel.querySelectorAll('.card');
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  carousel.scrollBy({left: direction * step, behavior: motion.matches ? 'instant' : 'smooth'});
}
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
carousel.addEventListener('scroll', updateControls, {passive: true});
new ResizeObserver(updateControls).observe(carousel);
updateControls();