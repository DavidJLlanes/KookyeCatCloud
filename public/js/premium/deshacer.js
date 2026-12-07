'use strict';
/* «Deshacer» tras enviar archivos a la papelera: un aviso con botón durante 8 s que los restaura sin pasar por la papelera a mano.
   K.toastAccion(texto, etiqueta, fn) es el aviso con botón; K.deshaceArchivos(items) lo usa al borrar archivos. */
(function () {
  if (!window.K) return;
  K.toastAccion = (texto, etiqueta, fn, ms) => {
    const host = document.getElementById('toast-host'); if (!host) return;
    host.textContent = '';
    const t = el('div', 'toast con-accion'); t.append(el('span', null, texto));
    const b = el('button', 'toast-btn', etiqueta); b.type = 'button';
    b.addEventListener('click', async () => { b.disabled = true; clearTimeout(K._toastAccionT); try { await fn(); } catch (e) { K.fail ? K.fail(e) : K.toast('No se pudo deshacer'); } if (window.KccMov) KccMov.sale(t, 200); else t.remove(); });
    t.append(b); host.appendChild(t);
    clearTimeout(K._toastAccionT);
    K._toastAccionT = setTimeout(() => { if (t.isConnected) { if (window.KccMov) KccMov.sale(t, 230); else t.remove(); } }, ms || 8000);
  };
  const padre = (rel) => String(rel).replace(/^\/+/, '').split('/').slice(0, -1).join('/');
  K.deshaceArchivos = (items, texto) => {
    const t0 = Date.now() - 5000, lista = items.map(i => ({ rel: i.rel, name: i.name }));
    K.toastAccion(texto || (lista.length === 1 ? 'En la papelera' : lista.length + ' elementos en la papelera'), 'Deshacer', async () => {
      const r = await api(BASE + '/api/trash'); if (!r.ok) throw new Error('No se pudo leer la papelera');
      const d = await r.json(), entradas = Array.isArray(d) ? d : (d.entries || d.items || []);
      let n = 0;
      for (const it of lista) {
        const e = entradas.filter(x => x.name === it.name && String(x.from || '').replace(/^\/+/, '') === padre(it.rel) && x.deletedAt >= t0).sort((a, b) => b.deletedAt - a.deletedAt)[0];
        if (!e) continue;
        const res = await post(BASE + '/api/trash/restore', { id: e.id }); if (res.ok) n++;
      }
      K.toast(n ? (n === 1 ? 'Restaurado' : n + ' elementos restaurados') : 'No se pudo deshacer: búscalo en la papelera');
      if (typeof refresh === 'function') refresh();
    });
  };
})();
