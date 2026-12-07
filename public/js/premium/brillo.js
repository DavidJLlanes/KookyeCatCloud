'use strict';
/* Brillo que sigue al cursor en tarjetas y miniaturas (solo con ratón). Escribe --mx y --my; el dibujo está en premium.css. */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  let el = null, x = 0, y = 0, prog = false;
  const pinta = () => { prog = false; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (x - r.left) + 'px'); el.style.setProperty('--my', (y - r.top) + 'px'); };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || document.documentElement.dataset.mov !== 'full') return;
    const c = e.target.closest && e.target.closest('.card, #file-list .tile'); el = c; x = e.clientX; y = e.clientY;
    if (c && !prog) { prog = true; requestAnimationFrame(pinta); }
  }, { passive: true });
})();
