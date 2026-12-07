'use strict';
/* Esqueletos de carga: si una sección vacía espera datos del servidor más de 250 ms, enseña barras con brillo en vez de un hueco. */
(function () {
  if (!window.fetch) return;
  const orig = window.fetch.bind(window);
  let vivas = 0, temporizador = 0, tope = 0, quita = 0, esq = null;
  const vista = () => document.querySelector('main[id^="view-"]:not([hidden])');
  const quitaEsq = () => { clearTimeout(tope); if (esq) { const e = esq; esq = null; e.classList.add('fuera'); setTimeout(() => e.remove(), 180); } };
  function pon() {
    const v = vista(); if (!v || esq || vivas <= 0 || v.id === 'view-map') return;
    if (v.textContent.trim().length > 40 || v.querySelector('img,canvas,.leaflet-container')) return;
    esq = document.createElement('div'); esq.className = 'm-skel'; esq.setAttribute('aria-hidden', 'true'); esq.dataset.sinMov = '';
    for (let i = 0; i < 5; i++) { const f = document.createElement('div'); f.className = 'f'; f.innerHTML = '<span class="a"></span><span class="b"><i></i><i></i></span>'; f.style.setProperty('--w', (62 + ((i * 17) % 30)) + '%'); esq.appendChild(f); }
    v.prepend(esq); tope = setTimeout(quitaEsq, 4000);
  }
  window.fetch = function (input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    const get = !(init && init.method && init.method !== 'GET') && !(input && input.method && input.method !== 'GET');
    if (!get || !/\/api\//.test(url) || /\/api\/(game|push|events|session|me)\b/.test(url)) return orig(input, init);
    vivas++; clearTimeout(quita); if (!esq) { clearTimeout(temporizador); temporizador = setTimeout(pon, 250); }
    const fin = () => { vivas = Math.max(0, vivas - 1); if (!vivas) { clearTimeout(temporizador); quita = setTimeout(quitaEsq, 60); } };
    const p = orig(input, init); p.then(fin, fin); return p;
  };
})();
