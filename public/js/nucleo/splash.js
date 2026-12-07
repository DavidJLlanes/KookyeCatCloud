'use strict';
/* Cierra el splash de arranque cuando la app (o el inicio de sesión) ya está a la vista. Se enseña una vez por sesión del
   navegador: al recargar con la app abierta no vuelve a salir. Mínimo 900 ms para que se vea la animación entera. */
(function () {
  const s = document.getElementById('splash'); if (!s) return;
  let visto = false;
  try { visto = sessionStorage.getItem('kcc-splash') === '1'; sessionStorage.setItem('kcc-splash', '1'); } catch { /* sin almacenamiento */ }
  const quita = () => { s.classList.add('fuera'); setTimeout(() => s.remove(), 600); };
  if (visto) { s.remove(); return; }
  const t0 = performance.now();
  const listo = () => { const a = document.getElementById('app'), l = document.getElementById('login-screen'); return (a && !a.hidden) || (l && !l.hidden); };
  const mira = () => {
    if (!s.isConnected) return;
    if (listo() || performance.now() - t0 > 4000) setTimeout(quita, Math.max(0, 900 - (performance.now() - t0)));
    else setTimeout(mira, 80);
  };
  mira();
})();
