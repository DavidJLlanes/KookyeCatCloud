'use strict';
/* Aurora ligera: se pausa con la pestaña oculta y mientras el visor a pantalla completa está abierto (no se ve y cuesta batería). */
(function () {
  const r = document.documentElement, lb = document.getElementById('lightbox');
  const act = () => r.classList.toggle('m-quieto', document.hidden || !!(lb && !lb.hidden));
  document.addEventListener('visibilitychange', act);
  if (lb) new MutationObserver(act).observe(lb, { attributes: true, attributeFilter: ['hidden'] });
})();
