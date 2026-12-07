'use strict';
/* Vibración y sonidos discretos. Los sonidos se sintetizan con Web Audio (sin archivos) y solo suenan si el usuario los activó. */
(function () {
  const P = window.KccPrem; if (!P) return;
  let ultima = 0;
  P.vibra = (ms) => {
    try { if (P.ajuste('vibra') && P.animado() && P.vibraSoportada()) navigator.vibrate(ms || 8); } catch { /* sin vibración */ }
  };
  let ctx = null;
  const tono = (f, ini, dur, vol) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + ini;
    o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  };
  const NOTAS = { tick: [[880, 0, 0.06, 0.05]], ok: [[660, 0, 0.09, 0.06], [990, 0.07, 0.12, 0.05]], logro: [[523, 0, 0.14, 0.07], [659, 0.1, 0.14, 0.07], [784, 0.2, 0.14, 0.07], [1047, 0.3, 0.3, 0.06]] };
  P.sonido = (tipo) => {
    try {
      if (!P.ajuste('sonido') || !P.animado()) return;
      const ahora = Date.now(); if (tipo === 'tick' && ahora - ultima < 70) return; ultima = ahora;
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      (NOTAS[tipo] || NOTAS.tick).forEach(n => tono(n[0], n[1], n[2], n[3]));
    } catch { /* sin audio */ }
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('.tab, .mobilenav button');
    if (t) { P.vibra(8); P.sonido('tick'); }
  }, true);
  document.addEventListener('change', (e) => {
    if (e.target && e.target.matches && e.target.matches('.k-switch input')) { P.vibra(12); P.sonido('tick'); }
  }, true);
})();
