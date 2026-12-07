'use strict';
/* Inicio: resumen del día al abrir la app. No guarda nada propio: junta lo que ya hay en Calendario, Recordatorios y Notas. */
(function () {
  const I = K.inicio = K.inicio || {};
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const saludo = () => { const h = new Date().getHours(); return h < 6 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; };
  const nombre = () => { const u = (typeof state !== 'undefined' && state.user && state.user.username) || ''; return u ? u.charAt(0).toUpperCase() + u.slice(1) : ''; };
  const hora = (s) => { const m = /T(\d\d:\d\d)/.exec(s || ''); return m ? m[1] : ''; };

  function tarjeta(titulo, icono, destino) {
    const c = el('section', 'card in-card');
    const h = el('h3'); h.append(icon(icono), document.createTextNode(' ' + titulo));
    if (destino) { const a = el('button', 'in-mas', 'Ver todo'); a.type = 'button'; a.addEventListener('click', () => switchTab(destino)); h.appendChild(a); }
    c.appendChild(h); return c;
  }
  const fila = (txt, sub, alPulsar, color) => {
    const b = el('button', 'in-fila'); b.type = 'button';
    if (color) { const p = el('i', 'in-punto'); p.style.background = color; b.appendChild(p); }
    const t = el('span', 'in-t'); t.append(el('b', null, txt)); if (sub) t.append(el('small', 'k-faint', sub));
    b.appendChild(t); b.addEventListener('click', alPulsar); return b;
  };
  const vacio = (txt) => el('p', 'k-faint in-vacio', txt);

  async function pinta() {
    const v = document.getElementById('view-inicio'); if (!v) return;
    const f = new Date();
    v.textContent = '';
    const cab = el('header', 'in-cab');
    const t = el('h1', 'in-saludo', `${saludo()}${nombre() ? ', ' + nombre() : ''}`);
    cab.append(t, el('p', 'k-faint in-fecha', `${DIAS[f.getDay()]}, ${f.getDate()} de ${MESES[f.getMonth()]}`));
    v.appendChild(cab);

    const acc = el('div', 'in-acciones');
    [['Nueva nota', 'i-note', () => { switchTab('notes'); setTimeout(() => { const b = document.getElementById('btn-new-note'); if (b) b.click(); }, 80); }],
     ['Subir archivos', 'i-upload', () => { switchTab('files'); setTimeout(() => { const b = document.getElementById('btn-upload'); if (b) b.click(); }, 80); }],
     ['Nuevo evento', 'i-calendar', () => K.calendar && K.calendar.newEvent()],
     ['Buscar', 'i-search', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))]]
      .forEach(([n, ic, fn]) => { const b = el('button', 'in-acc'); b.type = 'button'; b.append(icon(ic), el('span', null, n)); b.addEventListener('click', fn); acc.appendChild(b); });
    v.appendChild(acc);

    const rejilla = el('div', 'in-rejilla'); v.appendChild(rejilla);
    const d = await I.carga();
    if (document.getElementById('view-inicio').hidden) return;

    const hoy = tarjeta('Hoy', 'i-calendar', 'calendar');
    if (d.eventos.length) d.eventos.forEach(e => hoy.appendChild(fila(e.title || 'Evento', e.allDay ? 'Todo el día' : hora(e.start), () => K.calendar && K.calendar.goto && K.calendar.goto(new Date()) , e.color || '#4f7cff')));
    else hoy.appendChild(vacio('Nada en el calendario para hoy.'));
    rejilla.appendChild(hoy);

    const pen = tarjeta('Pendiente', 'i-list-check', 'recordatorios');
    if (d.pendientes.length) d.pendientes.forEach(r => pen.appendChild(fila(r.titulo, r.fecha ? (r.fecha < d.hoy ? 'Vencido · ' : '') + r.fecha + (r.hora ? ' ' + r.hora : '') : 'Sin fecha', () => switchTab('recordatorios'))));
    else pen.appendChild(vacio('Todo al día. No tienes recordatorios pendientes.'));
    rejilla.appendChild(pen);

    const nt = tarjeta('Notas recientes', 'i-note', 'notes');
    if (d.recientes.length) d.recientes.forEach(n => nt.appendChild(fila(n.title || 'Nota sin título', n.updatedAt ? fmtDate(n.updatedAt) : '', () => { switchTab('notes'); setTimeout(() => { if (typeof abrirNota === 'function') abrirNota(n.id); }, 120); })));
    else nt.appendChild(vacio(d.hayNotas ? 'Aún no hay notas. Crea la primera con «Nueva nota».' : 'No se pudieron cargar las notas.'));
    rejilla.appendChild(nt);

    const g = K.game && K.game.state;
    if (g) {
      const pr = tarjeta('Tu progreso', 'i-star', 'logros');
      const lin = el('div', 'in-progreso');
      [['Nivel', String(g.nivel)], ['Racha', `${g.racha} d`], ['Logros', `${g.logros.hechos}/${g.logros.total}`]].forEach(([n, x]) => { const s = el('div', 'in-dato'); s.append(el('b', null, x), el('small', 'k-faint', n)); lin.appendChild(s); });
      pr.appendChild(lin); rejilla.appendChild(pr);
    }
  }
  K.registerView('inicio', { open: pinta, close() {} });
  // Si la sesión ya estaba abierta y esta pantalla se cargó después de arrancar la app, se pinta ahora
  if (typeof state !== 'undefined' && state.tab === 'inicio') pinta();
})();
