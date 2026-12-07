'use strict';
/* Ajustes de sensaciones (vibración y sonidos) y tarjeta «Sensaciones» de Cuenta. Se guardan en este dispositivo.
   Expone window.KccPrem con vibra(), sonido() y los ganchos que usan el resto de archivos de js/premium/. */
(function () {
  const KEY = 'kcc-sens';
  const POR_DEFECTO = { vibra: true, sonido: false };
  const leer = () => { try { return Object.assign({}, POR_DEFECTO, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return Object.assign({}, POR_DEFECTO); } };
  const P = window.KccPrem = window.KccPrem || {};
  P.ajuste = (k) => leer()[k];
  P.fijaAjuste = (k, v) => { const a = leer(); a[k] = v; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch { /* sin almacenamiento */ } };
  P.animado = () => document.documentElement.dataset.mov !== 'off';
  P.vibraSoportada = () => typeof navigator.vibrate === 'function';

  function monta() {
    const caja = document.getElementById('prem-ctl');
    if (!caja || caja.dataset.listo) return;
    caja.dataset.listo = '1';
    const fila = (clave, texto, ayuda, alActivar) => {
      const l = document.createElement('label'); l.className = 'k-switch';
      const i = document.createElement('input'); i.type = 'checkbox'; i.checked = !!P.ajuste(clave);
      const t = document.createElement('span'); t.textContent = texto;
      l.append(i, Object.assign(document.createElement('span'), { className: 'track' }), t);
      const s = document.createElement('small'); s.className = 'k-faint pu-ayuda'; s.textContent = ayuda; l.appendChild(s);
      i.addEventListener('change', () => { P.fijaAjuste(clave, i.checked); if (i.checked && alActivar) alActivar(); });
      return l;
    };
    caja.appendChild(fila('sonido', 'Sonidos suaves', 'Pequeños tonos al cambiar de sección, al activar interruptores y al ganar logros. Desactivados por defecto.', () => P.sonido && P.sonido('ok')));
    caja.appendChild(fila('vibra', 'Vibración', P.vibraSoportada() ? 'Un toque breve al pulsar pestañas e interruptores y al ganar logros.' : 'Este navegador no permite vibrar (por ejemplo, Safari en iPhone): el ajuste no tendrá efecto aquí.', () => P.vibra && P.vibra(15)));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monta); else monta();
})();
