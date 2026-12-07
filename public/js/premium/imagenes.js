'use strict';
/* Imágenes que aparecen con un fundido en vez de «saltar» al cargar (miniaturas, portadas, fotos). Solo opacidad y escala. */
(function () {
  const EXCL = '#lightbox, .leaflet-container, [data-sin-mov], .emoji, .twemoji';
  const tratar = (img) => {
    if (img.tagName !== 'IMG' || img.complete || img.classList.contains('m-ld') || img.closest(EXCL)) return;
    if (document.documentElement.dataset.mov === 'off') return;
    img.classList.add('m-ld');
    setTimeout(() => img.classList.remove('m-ld'), 6000);    // por si nunca llega el evento
  };
  new MutationObserver((ms) => {
    for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType !== 1) return; if (n.tagName === 'IMG') tratar(n); else if (n.querySelectorAll) n.querySelectorAll('img').forEach(tratar); });
  }).observe(document.body, { childList: true, subtree: true });
  const listo = (e) => { const i = e.target; if (i && i.classList && i.classList.contains('m-ld')) { i.classList.remove('m-ld'); i.classList.add('m-ld-ok'); setTimeout(() => i.classList.remove('m-ld-ok'), 450); } };
  document.addEventListener('load', listo, true); document.addEventListener('error', listo, true);
})();
