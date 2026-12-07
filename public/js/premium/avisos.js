'use strict';
/* Avisos con icono de estado: un check que se dibuja al confirmar algo; los de error llevan un signo de exclamación. */
(function () {
  const host = document.getElementById('toast-host'); if (!host) return;
  const ERR = /error|no se pudo|no se puede|fall|inválid|invalid|demasiad|prohibid|no hay|ya existe|sin conexi/i;
  new MutationObserver((ms) => {
    for (const m of ms) m.addedNodes.forEach(t => {
      if (t.nodeType !== 1 || !t.classList.contains('toast') || t.querySelector('.t-ico') || t.classList.contains('con-accion')) return;
      const mal = ERR.test(t.textContent), s = document.createElement('span'); s.className = 't-ico ' + (mal ? 'mal' : 'bien'); s.setAttribute('aria-hidden', 'true');
      s.innerHTML = mal ? '<svg viewBox="0 0 24 24"><path d="M12 7v6"/><path d="M12 17h.01"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>';
      t.prepend(s);
    });
  }).observe(host, { childList: true });
})();
