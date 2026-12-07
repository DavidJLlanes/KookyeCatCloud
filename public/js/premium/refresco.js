'use strict';
/* Tirar hacia abajo para actualizar (solo móvil, solo en secciones de contenido): recarga la sección abierta. */
(function () {
  if (!matchMedia('(pointer:coarse)').matches) return;
  const SECCIONES = /^(files|notes|shopping|calendar|contacts|prompts|trash|colecciones|cuenta|admin|pagos|marcadores|logros|recordatorios|documentos|bases)$/;
  const UMBRAL = 80;
  let ini = null, ind = null, ocupado = false;
  const bloquea = (t) => !t.closest || t.closest('.leaflet-container,[contenteditable="true"],textarea,input,canvas,.overlay:not([hidden]),#lightbox:not([hidden]),.modal,select,#file-list.arrastrando');
  const arriba = () => (document.scrollingElement || document.documentElement).scrollTop <= 0;
  const quita = (i) => { if (!i) return; i.style.transition = 'opacity .2s, transform .2s'; i.style.opacity = '0'; i.style.transform = 'translate3d(-50%,-20px,0)'; setTimeout(() => i.remove(), 240); };
  document.addEventListener('touchstart', (e) => {
    ini = null; if (ocupado || e.touches.length !== 1 || typeof state === 'undefined' || !SECCIONES.test(state.tab) || !arriba() || bloquea(e.target)) return;
    ini = { y: e.touches[0].clientY, x: e.touches[0].clientX, k: 0 };
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!ini) return; const t = e.touches[0], dy = t.clientY - ini.y, dx = Math.abs(t.clientX - ini.x);
    if (dy < 6 || dx > dy || !arriba()) { if (dy < -4) { ini = null; quita(ind); ind = null; } return; }
    if (!ind) { ind = document.createElement('div'); ind.className = 'm-refresco'; ind.dataset.sinMov = ''; ind.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>'; document.body.appendChild(ind); }
    ini.k = Math.min(1, dy / UMBRAL);
    ind.style.opacity = String(ini.k); ind.style.transform = `translate3d(-50%,${Math.min(dy, 110) * 0.55}px,0) rotate(${ini.k * 270}deg)`; ind.classList.toggle('listo', ini.k >= 1);
  }, { passive: true });
  const fin = async () => {
    const i = ind, k = ini && ini.k; ind = null; ini = null; if (!i) return;
    if (k < 1) { quita(i); return; }
    ocupado = true; i.classList.add('gira'); i.style.opacity = '1'; i.style.transform = 'translate3d(-50%,52px,0)';
    window.KccPrem && KccPrem.vibra && KccPrem.vibra(12);
    try { switchTab(state.tab); } catch { /* sección sin recarga */ }
    setTimeout(() => { quita(i); ocupado = false; }, 900);
  };
  document.addEventListener('touchend', fin, { passive: true });
  document.addEventListener('touchcancel', () => { quita(ind); ind = null; ini = null; }, { passive: true });
})();
