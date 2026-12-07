// El servidor sustituye el marcador de la línea siguiente por el identificador de versión al servir este archivo (ver /sw.js en server.js)
const BUILD = '__BUILD__';
const CACHE = 'kookyecatcloud-shell-' + BUILD;
// El prefijo (subcarpeta del dominio) sale del ámbito con el que se registró el worker
const BASE = new URL(self.registration.scope).pathname.replace(/\/+$/, '');
const SHELL = ['/', '/js/nucleo/movimiento.js', '/css/app/splash.css', '/css/app/premium.css', '/css/app/hoja.css', '/css/app/temas-claros.css', '/css/app/pila-avisos.css', '/js/premium/pila.js', '/js/nucleo/hoja.js', '/js/nucleo/splash.js', '/css/inicio.css', '/js/inicio/datos.js', '/js/inicio/inicio.js', '/js/premium/ajustes.js', '/js/premium/esqueletos.js', '/js/premium/sensaciones.js', '/js/premium/confeti.js', '/js/premium/contadores.js', '/js/premium/brillo.js', '/js/premium/gestos.js', '/js/premium/fondo.js', '/js/premium/deshacer.js', '/js/premium/refresco.js', '/js/premium/imagenes.js', '/js/premium/avisos.js', '/js/app/base.js', '/js/app/markdown.js', '/js/app/tema.js', '/js/app/sesion.js', '/js/app/navegacion/lista.js', '/js/app/navegacion/tandas.js', '/js/app/navegacion/agrupacion.js', '/js/app/navegacion/arrastrar.js', '/js/app/navegacion/menu-contextual.js', '/js/app/navegacion/filas.js', '/js/app/navegacion/busqueda-seleccion.js', '/js/app/navegacion/mover.js', '/js/app/visores/foto.js', '/js/app/visores/documentos.js', '/js/app/visores/hojas.js', '/js/app/visores/texto.js', '/js/app/visores/mapa.js', '/js/app/visores/detalles.js', '/js/app/papelera-subida.js', '/js/app/notas.js', '/vendor/qrcode/qrcode.js', '/js/app/qr-enlace.js', '/js/app/zip-enlaces.js', '/js/app/notas-papelera.js', '/js/app/espacio-admin.js', '/js/app/colecciones.js', '/js/app/admin-herramientas.js', '/js/app/cuenta.js', '/js/app/inicio-seccion.js', '/js/app/inicio.js', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/icon-maskable-512.png', '/icons/icon-512.webp', '/apple-touch-icon.png', '/favicon.ico', '/og-image-v2.jpg',
  '/vendor/leaflet/leaflet.js', '/vendor/leaflet/leaflet.css', '/css/app/fuentes.css', '/vendor/fonts/inter-latin-wght-normal.woff2', '/vendor/fonts/archivo-latin-wght-normal.woff2', '/vendor/fonts/jetbrains-mono-latin-wght-normal.woff2', '/css/app/tokens.css', '/css/app/base.css', '/css/app/archivos.css', '/css/app/visores.css', '/css/app/paneles.css', '/css/app/responsive.css', '/css/app/movimiento.css', '/css/modules.css', '/css/enlaces.css', '/css/buscar.css', '/js/buscar/datos.js', '/js/buscar/resultados.js', '/js/buscar/ia.js', '/js/buscar/ajustes.js', '/js/buscar/index.js', '/css/importar.css', '/css/documentos.css', '/js/nucleo/kit-formato.js', '/js/documentos/datos.js', '/js/documentos/sanea.js', '/js/documentos/comandos.js', '/js/documentos/barra.js', '/js/documentos/editor.js', '/js/documentos/lista.js', '/js/documentos/index.js', '/js/importar/datos.js', '/js/importar/tablas.js', '/js/importar/elegir.js', '/js/importar/revisar.js', '/js/importar/index.js', '/js/enlaces/datos.js', '/js/enlaces/acciones.js', '/js/enlaces/lista.js', '/js/enlaces/index.js', '/css/deslizar.css', '/js/nucleo/deslizar.js', '/css/calendar.css', '/css/prompts.css', '/css/sistema.css', '/css/contacts.css', '/css/complementos.css', '/css/notes.css', '/css/shopping.css', '/css/games.css', '/css/bases.css', '/css/bases-vistas.css', '/css/sonidos.css', '/css/push.css', '/css/perfil.css', '/css/pagos.css', '/css/marcadores.css', '/css/recordatorios.css', '/css/notes-imagenes.css', '/css/notes-ricos.css', '/css/codigo.css', '/vendor/highlightjs/highlight.min.js', '/css/game.css', '/css/creativos.css', '/js/creativos/dibujos.js', '/js/creativos/pizarra-editor.js', '/js/creativos/pizarra.js', '/vendor/gameicons/gameicons.svg', '/js/nucleo/tema-inicial.js', '/js/nucleo/ime.js', '/js/nucleo/textsize.js', '/js/nucleo/viewport-fix.js', '/js/nucleo/kit.js', '/js/nucleo/columnas-vista.js', '/js/nucleo/kit-foco.js', '/js/nucleo/kit-atras.js', '/js/nucleo/confirma-borrado.js', '/js/nucleo/guardar.js', '/css/guardar.css', '/js/valores/clave.js', '/js/valores/campos.js', '/js/valores/pantalla.js', '/js/copias/copias.js', '/css/copias.css', '/css/valores.css', '/js/nucleo/zoom.js', '/js/calendar/estado.js', '/js/calendar/datos.js', '/js/calendar/estructura.js', '/js/calendar/lateral.js', '/js/calendar/mes.js', '/js/calendar/semana.js', '/js/calendar/agenda.js', '/js/calendar/evento.js', '/js/calendar/avisos.js', '/js/calendar/registro.js',
  '/js/nucleo/docexport.js', '/js/calendar/ics.js', '/js/calendar/extra.js', '/js/prompts/estado.js', '/js/prompts/datos.js', '/js/prompts/estructura.js', '/js/prompts/lateral.js', '/js/prompts/gestion.js', '/js/prompts/filtros.js', '/js/prompts/tarjetas.js', '/js/prompts/seleccion.js', '/js/prompts/copiar.js', '/js/prompts/ficha.js', '/js/prompts/editor.js', '/js/prompts/importar.js', '/js/prompts/registro.js', '/js/prompts/extra.js', '/js/prompts/pro.js', '/js/game/game.js', '/js/tetris/estado.js', '/js/tetris/sonido.js', '/js/tetris/motor.js', '/js/tetris/dibujo.js', '/js/tetris/interfaz.js', '/js/tetris/entrada.js', '/js/tetris/pantallas.js', '/js/arcade/estado.js', '/js/arcade/sonido.js', '/js/arcade/marco.js', '/js/arcade/g2048.js', '/js/arcade/breakout.js', '/js/clip/clip.js', '/js/contacts/estado.js', '/js/contacts/datos.js', '/js/contacts/vista.js', '/js/contacts/ficha.js', '/js/contacts/editor.js', '/js/contacts/importar.js', '/js/contacts/registro.js', '/js/fotos/fotos.js', '/js/notes/inline.js', '/js/notes/parser.js', '/js/notes/bloques.js', '/js/notes/tablas.js', '/js/notes/visor.js', '/js/notes/modelo.js', '/js/notes/seleccion.js', '/js/notes/eventos.js', '/js/notes/slash.js', '/js/notes/ricos.js', '/js/notes/ricos-estructura.js', '/js/notes/ricos-columnas.js', '/js/notes/ricos-indice.js', '/js/notes/ricos-ecuacion.js', '/js/notes/ricos-diagrama.js', '/js/notes/ricos-incrustado.js', '/js/notes/ricos-base-vistas.js', '/js/notes/ricos-base.js', '/js/notes/ricos-sincronizado.js', '/js/notes/ricos-boton.js', '/js/notes/menciones.js', '/js/notes/barra.js', '/js/notes/montaje.js', '/js/notes/propiedades.js', '/js/notes/registro.js', '/js/notes/extra.js', '/js/notes-imagenes/optimiza.js', '/js/notes-imagenes/subida.js', '/js/notes-imagenes/insertar.js', '/js/notes-imagenes/selector.js', '/js/notes-imagenes/boton.js', '/js/shopping/shopping.js', '/js/games/estado.js', '/js/games/vista.js', '/js/games/anadir.js', '/js/games/ficha.js', '/js/games/resincroniza.js', '/js/games/estadisticas.js', '/js/games/tarjetas.js', '/js/games/registro.js', '/js/bases/estado.js', '/js/bases/datos.js', '/js/bases/consulta.js', '/js/bases/selectores.js', '/js/bases/celdas.js', '/js/bases/tabla-totales.js', '/js/bases/tabla-orden.js', '/js/bases/tabla.js', '/js/bases/kanban.js', '/js/bases/calendario.js', '/js/bases/galeria.js', '/js/bases/lineatiempo.js', '/js/bases/fila.js', '/js/bases/plantillas.js', '/js/bases/columnas.js', '/js/bases/vista.js', '/js/bases/lista.js', '/js/bases/base.js', '/js/bases/index.js', '/js/pagos/datos.js', '/js/pagos/lista.js', '/js/pagos/grafico.js', '/js/pagos/adjuntos.js', '/js/pagos/formulario.js', '/js/pagos/index.js', '/js/marcadores/datos.js', '/js/marcadores/tarjeta.js', '/js/marcadores/listado.js', '/js/marcadores/formulario.js', '/js/marcadores/index.js', '/js/recordatorios/datos.js', '/js/recordatorios/avisos.js', '/js/recordatorios/formulario.js', '/js/recordatorios/fila.js', '/js/recordatorios/lista.js', '/js/recordatorios/vinculado.js', '/js/recordatorios/index.js', '/js/codigo/estado.js', '/js/codigo/lista.js', '/js/codigo/proyecto.js', '/js/codigo/archivos.js', '/js/codigo/panel.js', '/js/codigo/subidas.js', '/js/codigo/versiones.js', '/js/codigo/vistaweb.js', '/js/codigo/registro.js', '/js/app/transferir.js', '/js/perfil/perfil.js', '/js/perfil/recorte.js', '/js/sonidos/paquetes.js', '/js/sonidos/motor.js', '/js/sonidos/enlaces.js', '/js/sonidos/ajustes.js', '/js/push/datos.js', '/js/push/ajustes.js', '/js/push/index.js', '/js/exportar/exportar.js', '/js/app/archivos-calendario.js', '/js/app/versiones.js', '/js/vault/vault.js', '/js/app/compartir.js', '/js/app/passkeys.js', '/js/nucleo/actualizaciones.js', '/js/nucleo/omni.js'].map(p => BASE + p);
// La página pública de los enlaces no se cachea: /u/<id> siempre debe consultar al servidor

self.addEventListener('install', e => {
  // cache: 'reload' obliga a pedir lo último al servidor, no a la caché HTTP del navegador
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // El manifiesto siempre de la red: si Chrome lo lee de la caché al instalar, la app nace con atajos antiguos
  if (url.pathname === BASE + '/manifest.json') return;
  // Rutas dinámicas que nunca se cachean: API, feed iCal, WebDAV y páginas públicas de enlaces
  if (['/api/', '/ical/', '/dav/', '/s/', '/u/', '/audio/'].some(p => url.pathname.startsWith(BASE + p))) return;

  // La página principal va primero a la red (con 2,5 s de margen) y cae a la caché sin conexión:
  // así una versión nueva se ve al abrir y no se enseña un instante la anterior.
  if (e.request.mode === 'navigate') {
    e.respondWith(
      new Promise((resolve) => {
        const t = setTimeout(() => caches.match(e.request).then(c => c && resolve(c)), 2500);
        fetch(e.request).then(res => {
          clearTimeout(t);
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
          resolve(res);
        }).catch(() => { clearTimeout(t); caches.match(e.request).then(c => c ? resolve(c) : caches.match(BASE + '/').then(r => resolve(r || Response.error()))); });
      })
    );
    return;
  }
  // Stale-while-revalidate: responde al instante desde caché y actualiza por detrás,
  // guardando lo nuevo para que la app siga abriendo sin red.
  e.respondWith(
    caches.match(e.request).then(cached => {
      const network = fetch(e.request).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

/* ---------- Avisos push (lib/push): llegan con la app cerrada ---------- */
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { titulo: 'KookyeCatCloud', cuerpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(String(d.titulo || 'KookyeCatCloud').slice(0, 80), {
    body: String(d.cuerpo || '').slice(0, 300),
    icon: BASE + '/icons/icon-192.png',
    tag: d.etiqueta || 'kcc',            // un aviso nuevo de la misma sección sustituye al anterior
    renotify: true,
    data: { vista: /^[a-z]{2,20}$/.test(String(d.vista)) ? d.vista : '', rec: d.accion && d.accion.tipo === 'recordatorio' && /^[A-Za-z0-9_-]{4,40}$/.test(String(d.accion.id)) ? d.accion.id : '' },
    // Un aviso de un solo recordatorio se resuelve desde la propia notificación (iOS no muestra los botones: ahí se abre la app)
    actions: d.accion && d.accion.tipo === 'recordatorio' ? [{ action: 'hecho', title: 'Hecho' }, { action: 'posponer', title: 'Posponer 1 h' }] : [],
  }));
});

// Al pulsar: se enfoca la app si ya está abierta (y se le dice qué sección abrir) o se abre una ventana nueva
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const vista = (e.notification.data && e.notification.data.vista) || '';
  const rec = (e.notification.data && e.notification.data.rec) || '';
  if (rec && (e.action === 'hecho' || e.action === 'posponer')) {
    const ruta = e.action === 'hecho' ? '/hecho' : '/posponer', cuerpo = e.action === 'hecho' ? { hecho: true } : { minutos: 60 };
    e.waitUntil(fetch(BASE + '/api/recordatorios/' + rec + ruta, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) })
      .then(async (r) => {
        if (!r.ok) throw new Error('http ' + r.status);
        (await self.clients.matchAll({ type: 'window' })).forEach(c => c.postMessage({ tipo: 'recordatorios-cambio' }));
      })
      .catch(() => self.registration.showNotification('No se pudo completar', { body: 'Abre la app e inténtalo desde Recordatorios.', tag: 'kcc-rec-error', data: { vista: 'recordatorios' } })));
    return;
  }
  const url = BASE + '/' + (vista ? '?ver=' + vista : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((lista) => {
    const abierta = lista.find(c => new URL(c.url).origin === self.location.origin);
    if (abierta) { abierta.postMessage({ tipo: 'abrir-vista', vista }); return abierta.focus(); }
    return self.clients.openWindow(url);
  }));
});
