const images = Array.from(document.querySelectorAll('.feature img, #more .thumb'));
const cover = document.querySelector('.cover');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let pending = false;
function clamp(value) { return Math.max(0, Math.min(1, value)); }
function paint() {
  pending = false;
  const bounds = cover.getBoundingClientRect();
  const leaving = motion.matches ? 0 : clamp(-bounds.top / bounds.height);
  cover.style.setProperty('--hero-scale', 1 + .22 * leaving);
  cover.style.setProperty('--cover-fade', 1 - .72 * leaving);
  for (const image of images) {
    const box = image.getBoundingClientRect();
    const progress = clamp((innerHeight - box.top) / (innerHeight * .72));
    image.classList.add('reveal-image');
    image.style.setProperty('--brightness', motion.matches ? 1 : .52 + progress * .48);
    image.style.setProperty('--zoom', motion.matches ? 1 : .97 + progress * .055);
  }
}
function refresh() {
  if (!pending) { pending = true; requestAnimationFrame(paint); }
}
addEventListener('scroll', refresh, {passive:true});
addEventListener('resize', refresh);
motion.addEventListener('change', refresh);
refresh();
