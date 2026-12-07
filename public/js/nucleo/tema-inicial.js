'use strict';
/* Tema antes de pintar (evita un destello claro/oscuro). Ver Apariencia en app.js. */
(function () {
  var t = 'kookye';
  try {
    t = localStorage.getItem('kcc-theme');
    if (!t) { var old = localStorage.getItem('fc-tint'); t = old === 'oceano' ? 'oscuro' : 'kookye'; }
  } catch (e) { /* sin almacenamiento */ }
  if (t === 'auto') t = matchMedia('(prefers-color-scheme: light)').matches ? 'alba' : 'kookye';
  if (['kookye', 'alba', 'grafito', 'oscuro', 'claro', 'monocromo-oscuro', 'monocromo-claro'].indexOf(t) < 0) t = 'kookye';
  document.documentElement.dataset.theme = t;
})();
