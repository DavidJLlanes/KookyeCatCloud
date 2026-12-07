'use strict';
/* Pila de avisos (estilo Sonner): varios avisos a la vez, apilados con el más nuevo delante.
   · Al pasar el cursor o mantener el dedo, el montón se abre y el temporizador se detiene.
   · Se cierran arrastrando hacia un lado o hacia abajo.
   API: KccPila.agrega(nodo, ms) y KccPila.cierra(nodo). showToast y K.toastAccion la usan. */
(function () {
  const host = document.getElementById('toast-host'); if (!host) return;
  const MAX = 4, VISIBLES = 3, HUECO = 8;
  host.setAttribute('role', 'status'); host.setAttribute('aria-live', 'polite');
  let pausado = 0, sueltaT = 0;

  const vivos = () => Array.from(host.children).filter(t => t.classList.contains('toast') && !t.classList.contains('saliendo'));
  const quita = (t) => { if (!t || !t.isConnected) return; clearTimeout(t._pT); if (window.KccMov) KccMov.sale(t, 230); else t.remove(); setTimeout(coloca, 0); };

  function coloca() {
    const l = vivos(), n = l.length; let acum = 0;
    for (let k = 0; k < n; k++) {
      const t = l[n - 1 - k];                                   // k = 0 → el más nuevo
      const abierto = host.classList.contains('abierta');
      const y = abierto ? -acum : -k * 9;
      const s = abierto ? 1 : Math.max(.84, 1 - k * .05);
      t.style.setProperty('--y', y + 'px'); t.style.setProperty('--s', s);
      t.style.zIndex = String(100 - k);
      t.classList.toggle('oculto', !abierto && k >= VISIBLES);
      acum += t.offsetHeight + HUECO;
    }
  }

  function programa(t, ms) {
    clearTimeout(t._pT); t._resta = ms; t._t0 = Date.now();
    if (!pausado) t._pT = setTimeout(() => quita(t), ms);
  }
  function pausa() { pausado++; if (pausado > 1) return; clearTimeout(sueltaT); host.classList.add('abierta'); vivos().forEach(t => { clearTimeout(t._pT); t._resta = Math.max(1200, (t._resta || 0) - (Date.now() - t._t0)); }); coloca(); }
  function reanuda() {
    pausado = Math.max(0, pausado - 1); if (pausado) return;
    vivos().forEach(t => programa(t, t._resta || 2000));
    sueltaT = setTimeout(() => { host.classList.remove('abierta'); coloca(); }, 250);
  }

  function arrastra(t) {
    let x0 = 0, y0 = 0, id = null, activo = false, t0 = 0, dx = 0, dy = 0;
    t.addEventListener('pointerdown', (e) => { if (e.button > 0) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); activo = false; dx = dy = 0; if (e.pointerType !== 'mouse') pausa(); t._tocado = e.pointerType !== 'mouse'; });
    t.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return; dx = e.clientX - x0; dy = Math.max(0, e.clientY - y0);
      if (!activo && Math.hypot(dx, dy) > 7) { activo = true; try { t.setPointerCapture(id); } catch {} t.classList.add('arrastrando'); }
      if (activo) { t.style.setProperty('--dx', dx + 'px'); t.style.setProperty('--dy', dy + 'px'); t.style.opacity = String(Math.max(.2, 1 - Math.hypot(dx, dy) / 260)); }
    });
    const fin = (e) => {
      if (e.pointerId !== id) return; id = null;
      const v = Math.hypot(dx, dy) / Math.max(1, Date.now() - t0);
      t.classList.remove('arrastrando');
      if (activo && (Math.hypot(dx, dy) > 70 || v > .5)) {
        const lado = Math.abs(dx) >= dy ? 'x' : 'y';
        t.style.setProperty('--dx', lado === 'x' ? (dx < 0 ? -420 : 420) + 'px' : dx + 'px'); t.style.setProperty('--dy', lado === 'y' ? '160px' : dy + 'px'); t.style.opacity = '0';
        clearTimeout(t._pT); t.classList.add('saliendo'); t.inert = true; setTimeout(() => { t.remove(); coloca(); }, 260);
      } else if (activo) { t.style.setProperty('--dx', '0px'); t.style.setProperty('--dy', '0px'); t.style.opacity = ''; }
      activo = false;
      if (t._tocado) { t._tocado = false; reanuda(); }
    };
    t.addEventListener('pointerup', fin); t.addEventListener('pointercancel', fin);
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pausa(); });
    t.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') reanuda(); });
  }

  function agrega(t, ms) {
    const clave = t.dataset.k = t.dataset.k || t.textContent;
    vivos().forEach(o => { if (o.dataset.k === clave) { clearTimeout(o._pT); o.remove(); } });   // el mismo aviso no se repite
    const l = vivos(); while (l.length >= MAX) quita(l.shift());
    host.appendChild(t); arrastra(t); programa(t, ms || 3000); coloca();
    requestAnimationFrame(coloca);
  }
  window.KccPila = { agrega, cierra: quita };
  new ResizeObserver(() => coloca()).observe(host);
  new MutationObserver(() => coloca()).observe(host, { childList: true, subtree: true, characterData: true });
})();
