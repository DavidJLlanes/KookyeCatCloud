'use strict';

// Cierra temporalmente las escrituras HTTP mientras se fusionan los datos de una copia.
// Las peticiones que ya estaban en curso terminan antes de leer los archivos actuales.
function creaBarrera() {
  let activas = 0;
  let cerrada = false;
  let avisar = null;

  function middleware(req, res, next) {
    if (!['POST', 'PUT', 'PATCH', 'DELETE', 'MKCOL', 'MOVE', 'COPY', 'PROPPATCH'].includes(req.method)) return next();
    // Esta petición solo inicia el trabajo; no modifica los datos restaurados.
    if (req.method === 'POST' && req.path === '/api/admin/copias/recuperar') return next();
    if (cerrada) return res.status(503).json({ error: 'Recuperación en curso. Vuelve a intentarlo en unos instantes.' });
    activas++;
    let terminada = false;
    const termina = () => {
      if (terminada) return;
      terminada = true;
      activas--;
      if (!activas && avisar) { const fn = avisar; avisar = null; fn(); }
    };
    res.once('finish', termina);
    res.once('close', termina);
    next();
  }

  async function escrituraProgramada(fn) {
    if (cerrada) return;
    activas++;
    try { return await fn(); }
    finally {
      activas--;
      if (!activas && avisar) { const fnAviso = avisar; avisar = null; fnAviso(); }
    }
  }

  async function exclusiva(fn) {
    if (cerrada) throw new Error('Ya hay una recuperación en curso');
    cerrada = true;
    try {
      if (activas) await new Promise(resolve => { avisar = resolve; });
      return await fn();
    } finally {
      cerrada = false;
      avisar = null;
    }
  }

  return { middleware, exclusiva, escrituraProgramada, bloqueada: () => cerrada };
}

module.exports = { creaBarrera };
