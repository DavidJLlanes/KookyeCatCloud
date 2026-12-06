'use strict';
/* Movimiento premium de toda la aplicación. Trabaja con public/css/app/movimiento.css (aquí solo se decide CUÁNDO animar; el cómo está en el CSS):
   · cambio de sección: los bloques de la pantalla entran en cascada, desde el lado de la pestaña elegida;
   · listas y tarjetas que llegan juntas al abrir una sección: entran una tras otra (solo durante un instante tras el cambio,
     así editar o marcar algo no vuelve a animar toda la lista);
   · paneles que aparecen (se les quita `hidden`): entrada suave;
   · pulsar: cualquier cosa clicable se hunde un poco y rebota al soltar (propiedad `scale`, no pisa los transform de nadie);
   · ventanas y avisos: salen con animación (KccMov.sale);
   · ajuste «Animaciones» en Cuenta: Completas, Suaves (solo desvanecimientos) o Desactivadas. Se guarda en este dispositivo.
   Marca `data-sin-mov` en un elemento para que nada de lo suyo se anime. Solo se anima transform y opacity (60 fps). */
(function () {
  const KEY = 'kcc-mov';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const MODOS = [
    { id: 'full', nombre: 'Completas', ayuda: 'Rebotes, cascadas y transiciones entre secciones.' },
    { id: 'suave', nombre: 'Suaves', ayuda: 'Solo desvanecimientos, sin desplazamientos ni rebotes.' },
    { id: 'off', nombre: 'Desactivadas', ayuda: 'Sin animaciones: la interfaz cambia al instante.' },
  ];
  const guardado = () => { try { const v = localStorage.getItem(KEY); return MODOS.some(m => m.id === v) ? v : ''; } catch { return ''; } };
  const modo = () => guardado() || (reduce.matches ? 'suave' : 'full');
  const aplica = (m, guarda) => {
    root.dataset.mov = m;
    if (guarda) { try { localStorage.setItem(KEY, m); } catch { /* sin almacenamiento */ } }
  };
  aplica(modo(), false);
  reduce.addEventListener('change', () => { if (!guardado()) aplica(modo(), false); });
  const activo = () => root.dataset.mov !== 'off';

  // Reinicia una animación de clase (quita la clase, fuerza el recálculo y la pone de nuevo) y la retira al acabar
  function reinicia(nodo, clase, ms) {
    nodo.classList.remove(clase); void nodo.offsetWidth; nodo.classList.add(clase);
    clearTimeout(nodo._movT); nodo._movT = setTimeout(() => nodo.classList.remove(clase), ms);
  }

  // Quita un nodo con animación de salida (ventanas, avisos). Si no hay animación, lo quita al instante
  function sale(nodo, ms = 210) {
    if (!nodo || !nodo.isConnected) return;
    if (!activo()) { nodo.remove(); return; }
    nodo.classList.add('saliendo'); nodo.inert = true;
    setTimeout(() => nodo.remove(), ms);
  }

  /* ---------- Cambio de sección ---------- */
  const EXCLUIDO = '[data-sin-mov],.leaflet-container,[contenteditable="true"],#file-list';
  let previo = -1, observaItems = null, cierraVentana = 0;
  const orden = () => Array.from(document.querySelectorAll('#tabs .tab[data-view]'), b => b.dataset.view);

  function entraVista(main) {
    if (!activo()) return;
    const i = orden().indexOf(main.id.replace(/^view-/, ''));
    const dir = previo < 0 || i < 0 || i === previo ? 0 : Math.sign(i - previo);
    if (i >= 0) previo = i;
    main.style.setProperty('--m-x', dir * 28 + 'px');
    reinicia(main, 'm-in', 1000);
    abreVentana();
  }

  /* ---------- Listas y tarjetas que llegan juntas ---------- */
  const RE_ITEM = /(?:^|\s)(?!(?:k-grow|grow|arrow|narrow)(?:\s|$))[\w-]*(?:card|row|tile|item|fila|tarjeta|cell)(?:\s|$)/;
  const esItem = (n) => { const c = n.getAttribute && n.getAttribute('class'); return !!c && RE_ITEM.test(c); };

  function abreVentana() {
    clearTimeout(cierraVentana);
    if (!observaItems) {
      observaItems = new MutationObserver(procesa);
      observaItems.observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
    }
    cierraVentana = setTimeout(() => { if (observaItems) observaItems.disconnect(); observaItems = null; }, 1700);
  }

  function recoge(n, out) {
    if (out.length >= 60 || n.closest(EXCLUIDO)) return;
    if (esItem(n)) { out.push(n); return; }
    if (!n.childElementCount) return;
    for (const d of n.querySelectorAll('[class]')) {
      if (out.length >= 60) break;
      const ultimo = out[out.length - 1];
      if (esItem(d) && !(ultimo && ultimo.contains(d)) && !d.closest(EXCLUIDO)) out.push(d);
    }
  }

  function procesa(registros) {
    if (!activo()) return;
    const candidatos = [];
    for (const r of registros) for (const n of r.addedNodes) if (n.nodeType === 1) recoge(n, candidatos);
    if (candidatos.length < 3) return;
    // Primero se lee todo (visibilidad y animación propia), luego se escribe: una sola maqueta
    const validos = candidatos.filter(n => n.offsetParent !== null && getComputedStyle(n).animationName === 'none').slice(0, 40);
    validos.forEach((n, k) => {
      n.style.setProperty('--i', String(Math.min(k, 14)));
      n.classList.add('m-item');
      n.addEventListener('animationend', function fin(e) {
        if (e.target !== n) return;
        n.removeEventListener('animationend', fin); n.classList.remove('m-item'); n.style.removeProperty('--i');
      });
    });
  }

  /* ---------- Paneles que aparecen y secciones que se muestran ---------- */
  new MutationObserver((registros) => {
    if (!activo()) return;
    for (const r of registros) {
      const t = r.target;
      if (!(t instanceof HTMLElement) || t.hidden || r.oldValue === null) continue;   // solo «hidden» quitado
      if (t.matches('main[id^="view-"]')) { entraVista(t); continue; }
      if (t.id === 'app') { const v = t.querySelector('main.kcc-view:not([hidden])'); if (v) entraVista(v); else abreVentana(); continue; }
      if (t.classList.contains('overlay') || t.closest(EXCLUIDO) || t.closest('svg')) continue;
      const caja = t.getBoundingClientRect();
      if (caja.width >= 120 && caja.height >= 48) reinicia(t, 'm-pane', 700);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['hidden'], attributeOldValue: true, subtree: true });

  // Un clic en una pestaña abre la ventana aunque la sección ya estuviera abierta (volver al inicio de la sección)
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.tab, .mobilenav button')) abreVentana(); }, true);

  /* ---------- Pulsar: se hunde y rebota ---------- */
  let pulso = null;
  const sinPulso = 'input,textarea,select,[contenteditable="true"],[data-sin-mov],.leaflet-container';
  const INTERACTIVO = 'button,a[href],[role="button"],summary,label,.tab,.tile,.row';
  // El elemento que se hunde: el control más cercano (botón, enlace, fila…) o, si no hay, el que tiene cursor de mano (hereda: se toma el de más arriba de la cadena)
  function clicable(t) {
    if (t.classList.contains('overlay') || t.closest(sinPulso)) return null;
    let n = t.closest(INTERACTIVO);
    if (!n) {
      for (let x = t, i = 0; x && x !== document.body && i < 4 && getComputedStyle(x).cursor === 'pointer'; x = x.parentElement, i++) n = x;
    }
    if (!n || n.disabled || n.getAttribute('aria-disabled') === 'true' || getComputedStyle(n).cursor !== 'pointer') return null;
    return n;
  }
  function suelta() {
    if (!pulso) return;
    const { nodo, anim } = pulso; pulso = null;
    let actual = '1';
    try { const s = getComputedStyle(nodo).scale; if (s && s !== 'none') actual = s.split(' ')[0]; } catch { /* sin lectura */ }
    anim.cancel();
    nodo.animate([{ scale: actual }, { scale: '1.035', offset: .5 }, { scale: '1' }], { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
  document.addEventListener('pointerdown', (e) => {
    if (!activo() || root.dataset.mov === 'suave' || e.button > 0 || !e.target.closest) return;
    const nodo = clicable(e.target);
    if (!nodo || !nodo.animate) return;
    const alto = nodo.offsetHeight, ancho = nodo.offsetWidth;
    if (alto > 360 || ancho > innerWidth * .95 && alto > 120) return;
    const s = alto >= 120 ? .985 : alto >= 56 ? .975 : .92;
    suelta();
    pulso = { nodo, anim: nodo.animate([{ scale: '1' }, { scale: String(s) }], { duration: 120, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }) };
  }, { capture: true, passive: true });
  for (const ev of ['pointerup', 'pointercancel', 'dragstart']) document.addEventListener(ev, suelta, { capture: true, passive: true });
  window.addEventListener('blur', suelta);

  /* ---------- Ajuste en Cuenta ---------- */
  function monta() {
    const caja = document.getElementById('mov-ctl');
    if (!caja || caja.childElementCount) return;
    const fila = document.createElement('div'); fila.className = 'm-ajuste'; fila.setAttribute('role', 'group'); fila.setAttribute('aria-label', 'Animaciones');
    const ayuda = document.createElement('p'); ayuda.className = 'm-ayuda';
    const marca = () => {
      const actual = root.dataset.mov;
      fila.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mov === actual)));
      ayuda.textContent = (MODOS.find(m => m.id === actual) || MODOS[0]).ayuda + (reduce.matches && !guardado() ? ' (Tu sistema pide reducir el movimiento.)' : '');
    };
    for (const m of MODOS) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.dataset.mov = m.id; b.textContent = m.nombre;
      b.addEventListener('click', () => { aplica(m.id, true); marca(); if (activo()) reinicia(b, 'm-pane', 700); });
      fila.appendChild(b);
    }
    marca(); caja.append(fila, ayuda);
  }

  window.KccMov = { sale, reinicia, monta, modo: () => root.dataset.mov };
  document.addEventListener('DOMContentLoaded', monta);
})();
