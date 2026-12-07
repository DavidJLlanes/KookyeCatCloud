'use strict';
/* Gestos en móvil: desliza desde el borde izquierdo para volver (cierra la ventana abierta, el visor o vuelve a la lista de notas).
   Y la foto del visor se abre creciendo desde su miniatura. */
(function () {
  const P = window.KccPrem || {};
  if (matchMedia('(pointer:coarse)').matches) {
    let ini = null, flecha = null;
    const accion = () => {
      const m = window.K && K.modalSuperior && K.modalSuperior();
      if (m) return () => (m.intentaCerrar || m.close)();
      const lb = document.getElementById('lightbox');
      if (lb && !lb.hidden) return () => document.getElementById('lb-close').click();
      const nb = document.getElementById('btn-notes-back');
      if (nb && nb.offsetParent !== null) return () => nb.click();
      return null;
    };
    document.addEventListener('touchstart', (e) => {
      const t = e.touches[0]; ini = null;
      if (e.touches.length !== 1 || t.clientX > 22 || !accion()) return;
      ini = { x: t.clientX, y: t.clientY, ok: false };
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (!ini) return; const t = e.touches[0], dx = t.clientX - ini.x, dy = Math.abs(t.clientY - ini.y);
      if (!flecha && dx > 10 && dx > dy * 1.5) { flecha = document.createElement('div'); flecha.className = 'm-atras'; flecha.dataset.sinMov = ''; flecha.textContent = '‹'; document.body.appendChild(flecha); }
      if (!flecha) return;
      const k = Math.max(0, Math.min(1, dx / 90)); ini.ok = k >= 1;
      flecha.style.transform = `translate3d(${Math.min(dx, 90) - 44}px,-50%,0) scale(${0.6 + 0.4 * k})`; flecha.style.opacity = String(k); flecha.classList.toggle('ok', ini.ok);
    }, { passive: true });
    const fin = () => {
      if (flecha) { const f = flecha; flecha = null; f.style.transition = 'opacity .18s, transform .18s'; f.style.opacity = '0'; setTimeout(() => f.remove(), 220); }
      if (ini && ini.ok) { const a = accion(); if (a) { P.vibra && P.vibra(10); a(); } }
      ini = null;
    };
    document.addEventListener('touchend', fin, { passive: true }); document.addEventListener('touchcancel', () => { ini = null; fin(); }, { passive: true });
  }
  // Foto compartida: de la miniatura pulsada al visor
  let mini = null;
  document.addEventListener('click', (e) => {
    const i = e.target.closest && (e.target.tagName === 'IMG' ? e.target : e.target.closest('.tile, .row, li, .card') && e.target.closest('.tile, .row, li, .card').querySelector('img'));
    mini = i && !i.closest('#lightbox') ? i : null;
  }, true);
  const lb = document.getElementById('lightbox'); if (!lb) return;
  new MutationObserver(() => {
    if (lb.hidden || !mini || document.documentElement.dataset.mov !== 'full') return;
    const o = mini, rO = o.getBoundingClientRect(); mini = null;
    if (rO.width < 8 || rO.bottom < 0 || rO.top > innerHeight) return;
    let intentos = 0;
    const prueba = () => {
      const img = lb.querySelector('#lb-media img'); if (!img) { if (++intentos < 20) setTimeout(prueba, 40); return; }
      const va = () => {
        const r = img.getBoundingClientRect(); if (!r.width) return;
        const sx = rO.width / r.width, sy = rO.height / r.height, dx = rO.left + rO.width / 2 - (r.left + r.width / 2), dy = rO.top + rO.height / 2 - (r.top + r.height / 2);
        img.animate([{ transform: `translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, opacity: 0.6 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.9,.25,1.05)' });
      };
      if (img.complete && img.naturalWidth) va(); else img.addEventListener('load', va, { once: true });
    };
    prueba();
  }).observe(lb, { attributes: true, attributeFilter: ['hidden'] });
})();
