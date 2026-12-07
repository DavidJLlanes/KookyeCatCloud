'use strict';
/* Confeti sutil (WAAPI, solo transform y opacidad). KccPrem.celebra() lo usan los avisos de logros. */
(function () {
  const P = window.KccPrem; if (!P) return;
  const COLORES = ['#4f7cff', '#a855f7', '#22d3ee', '#facc15', '#fb7185', '#34d399'];
  let ultimo = 0;
  P.celebra = (grande) => {
    P.vibra && P.vibra(grande ? [20, 40, 20] : 15); P.sonido && P.sonido('logro');
    const dm = document.documentElement.dataset.mov;
    if (dm === 'off' || dm === 'suave') return;
    const ahora = Date.now(); if (ahora - ultimo < 1500) return; ultimo = ahora;
    const caja = document.createElement('div'); caja.className = 'm-confeti'; caja.setAttribute('aria-hidden', 'true'); caja.dataset.sinMov = '';
    document.body.appendChild(caja);
    const n = grande ? 44 : 26, ancho = innerWidth, y0 = Math.min(innerHeight * 0.3, 220);
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.background = COLORES[i % COLORES.length];
      p.style.left = (ancho / 2 + (Math.random() - 0.5) * Math.min(ancho, 360)) + 'px'; p.style.top = y0 + 'px';
      if (i % 3 === 0) p.style.borderRadius = '50%';
      caja.appendChild(p);
      const dx = (Math.random() - 0.5) * 420, dy = 160 + Math.random() * 300, giro = (Math.random() - 0.5) * 900;
      p.animate([
        { transform: 'translate3d(0,0,0) rotate(0)', opacity: 1 },
        { transform: `translate3d(${dx * 0.6}px,${-60 - Math.random() * 60}px,0) rotate(${giro * 0.4}deg)`, opacity: 1, offset: 0.25 },
        { transform: `translate3d(${dx}px,${dy}px,0) rotate(${giro}deg)`, opacity: 0 },
      ], { duration: 1300 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
    }
    setTimeout(() => caja.remove(), 2200);
  };
})();
