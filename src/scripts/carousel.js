// Carrusel simple para rejillas que crecen (equipo, especialistas): con más de 3 elementos la rejilla
// pasa a desplazamiento horizontal nativo y estas flechas avanzan de una tarjeta en una.
import { $$, RM } from './dom.js';

export function initCarousels() {
  $$('[data-car]').forEach((car) => {
    const track = car.querySelector('[data-car-track]');
    const prev = car.querySelector('[data-car-prev]');
    const next = car.querySelector('[data-car-next]');
    if (!track || !prev || !next) return;
    const step = () => {
      const first = track.firstElementChild;
      return first ? first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0) : track.clientWidth;
    };
    const go = (dir) => track.scrollBy({ left: dir * step(), behavior: RM ? 'auto' : 'smooth' });
    const update = () => {
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });
}
