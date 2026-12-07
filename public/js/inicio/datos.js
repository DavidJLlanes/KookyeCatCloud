'use strict';
/* Inicio: lectura de lo que enseña la pantalla (eventos de hoy, pendientes, notas recientes). Cada pieza falla por separado. */
(function () {
  const I = K.inicio = K.inicio || {};
  const pide = async (url) => { try { const r = await api(BASE + url); return r.ok ? await r.json() : null; } catch { return null; } };
  I.carga = async () => {
    const hoy = K.d.ymd(new Date());
    const [ev, rec, notas] = await Promise.all([
      pide(`/api/calendar/events?from=${hoy}&to=${hoy}`),
      pide('/api/recordatorios'),
      pide('/api/notes'),
    ]);
    const eventos = ((ev && ev.events) || []).filter(e => !e.holiday && e.calendarId !== 'festivos').slice(0, 6);
    const pendientes = ((rec && rec.recordatorios) || []).filter(r => !r.hecho)
      .sort((a, b) => (a.fecha || '9999') < (b.fecha || '9999') ? -1 : 1).slice(0, 5);
    const lista = notas ? (Array.isArray(notas) ? notas : (notas.items || [])) : [];
    const recientes = lista.filter(n => n.type === 'note').sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 5);
    return { hoy, eventos, pendientes, recientes, hayNotas: !!notas };
  };
})();
