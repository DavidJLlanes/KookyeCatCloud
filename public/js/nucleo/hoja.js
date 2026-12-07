'use strict';
/* Hojas inferiores en móvil (≤ 640 px): menús, selectores y confirmaciones cortas suben desde abajo y se cierran arrastrando
   el asa hacia abajo, tocando fuera o con el gesto «atrás». En escritorio todo sigue como estaba.
   · K.pop (base de K.menu y de los selectores) se vuelve hoja;
   · K.confirm, K.ask y los diálogos con { hoja: true } se alinean abajo;
   · el menú de acciones de archivo (#action-modal) también.
   El dibujo está en css/app/hoja.css. No se tocan los formularios largos: esos siguen como ventana. */
(function () {
  if (!window.K) return;
  const movil = () => matchMedia('(max-width:640px)').matches;

  // Asa de arrastre: desliza el panel con el dedo; si baja lo bastante o va rápido se cierra, si no rebota a su sitio
  function agarra(panel, cierra) {
    const asa = el('div', 'k-sheet-agarre'); asa.setAttribute('aria-hidden', 'true'); panel.prepend(asa);
    let y0 = null, dy = 0, t0 = 0;
    asa.addEventListener('pointerdown', (e) => { y0 = e.clientY; dy = 0; t0 = performance.now(); try { asa.setPointerCapture(e.pointerId); } catch { /* sin captura */ } panel.style.transition = 'none'; });
    asa.addEventListener('pointermove', (e) => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); panel.style.transform = `translate3d(0,${dy}px,0)`; });
    const fin = () => {
      if (y0 === null) return;
      const veloc = dy / Math.max(1, performance.now() - t0); y0 = null;
      panel.style.transition = 'transform .28s cubic-bezier(.2,.9,.3,1.1)';
      if (dy > 90 || veloc > 0.6) {
        panel.style.transform = 'translate3d(0,110%,0)';
        setTimeout(() => { cierra(); panel.style.transform = ''; panel.style.transition = ''; }, 170);
      } else { panel.style.transform = ''; setTimeout(() => { panel.style.transition = ''; }, 300); }
    };
    asa.addEventListener('pointerup', fin); asa.addEventListener('pointercancel', fin);
  }

  // Popovers y menús
  const basePop = K.pop;
  K.pop = function () {
    const p = basePop.apply(this, arguments);
    if (!movil()) return p;
    const caja = p.el; caja.classList.add('k-sheet');
    const fondo = el('div', 'k-sheet-fondo'); document.body.insertBefore(fondo, caja);
    fondo.addEventListener('click', () => p.close());
    const obs = new MutationObserver(() => { if (!caja.isConnected) { fondo.remove(); obs.disconnect(); } });   // otro popover puede cerrar este sin pasar por p.close
    obs.observe(document.body, { childList: true });
    agarra(caja, () => p.close());
    return p;
  };

  // Diálogos cortos
  let corto = 0;
  for (const n of ['confirm', 'ask']) { const base = K[n]; K[n] = function () { corto++; try { return base.apply(this, arguments); } finally { corto--; } }; }
  const baseModal = K.modal;
  K.modal = function (opts) {
    const h = baseModal.apply(this, arguments);
    if ((corto || (opts && opts.hoja)) && movil()) { h.el.parentElement.classList.add('hoja'); agarra(h.el, () => h.intentaCerrar()); }
    return h;
  };

  // Menú de acciones de archivo (HTML fijo en index.html)
  const acciones = document.querySelector('#action-modal .modal');
  if (acciones) agarra(acciones, () => { const c = document.querySelector('#action-modal [data-close]'); if (c) c.click(); });
})();
