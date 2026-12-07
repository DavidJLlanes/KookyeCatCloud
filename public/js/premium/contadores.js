'use strict';
/* Contadores que suben hasta su valor al aparecer (Logros, Admin, Espacio, estadísticas). Solo cambia el texto del primer número. */
(function () {
  const P = window.KccPrem; if (!P) return;
  const SEL = '.stat .n, .gm-ficha b, .st-kpi b, .gms-kpi strong, [data-cuenta]';
  const NUM = /\d{1,3}(?:\.\d{3})+|\d+/;
  const fmt = (n, miles) => { const s = String(Math.round(n)); return miles ? s.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : s; };
  function anima(e) {
    const txt = e.textContent, m = NUM.exec(txt);
    if (!m || e.dataset.cu === txt || e.children.length) return;
    const fin = parseInt(m[0].replace(/\./g, ''), 10), miles = m[0].includes('.');
    if (!(fin >= 3) || fin > 1e9 || !P.animado() || document.documentElement.dataset.mov === 'suave') { e.dataset.cu = txt; return; }
    const pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length), t0 = performance.now(), dur = Math.min(900, 380 + fin * 4);
    const id = e._cuId = (e._cuId || 0) + 1;
    const escribe = (x) => { e.dataset.cu = x; e.textContent = x; };
    const paso = (t) => {
      if (e._cuId !== id) return;
      const k = Math.min(1, (t - t0) / dur), v = fin * (1 - Math.pow(1 - k, 3));
      escribe(pre + fmt(k < 1 ? v : fin, miles) + post);
      if (k < 1) requestAnimationFrame(paso);
    };
    escribe(pre + fmt(0, miles) + post);
    requestAnimationFrame(paso);
  }
  let pendiente = new Set(), prog = false;
  const vacia = () => { prog = false; const l = pendiente; pendiente = new Set(); l.forEach(e => { if (e.isConnected && e.offsetParent !== null) anima(e); }); };
  const cola = (e) => { pendiente.add(e); if (!prog) { prog = true; requestAnimationFrame(vacia); } };
  new MutationObserver((ms) => {
    for (const m of ms) {
      const n = m.target.nodeType === 3 ? m.target.parentElement : m.target; if (!n || n.nodeType !== 1) continue;
      if (n.matches && n.matches(SEL)) { if (n.dataset.cu !== n.textContent) cola(n); }
      else if (m.addedNodes) m.addedNodes.forEach(a => { if (a.nodeType === 1) { if (a.matches(SEL)) cola(a); a.querySelectorAll && a.querySelectorAll(SEL).forEach(cola); } });
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
