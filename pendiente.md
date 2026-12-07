# Pendiente

Ideas y tareas por hacer en KookyeCatCloud. Marca con `[x]` lo que se vaya completando.

## Recomendaciones (orden de prioridad)

> Comparación con Notion (solo uso personal) y orden sugerido de funciones nuevas: [docs/hoja-de-ruta-vs-notion.md](docs/hoja-de-ruta-vs-notion.md).

### Para hacer ya
- [ ] Probar en el móvil real: desplazamiento de ventanas, barra inferior grande, bloqueo de zoom (también en el mapa), foto de contacto y actualización en directo.
- [x] ~~Copia de seguridad automática de `DATA_DIR`, `users.json`, `.jwt-secret`, `shares.json` y `passkeys.json`.~~ Hecho: Administración → Copia de seguridad (archivo sin cifrar en `/var/backups/kookyecatcloud/`, diaria a las 3:00 con reintentos a las 4:00 y 5:00, comprobación y restauración documentada). Sin cifrar y sin copia fuera del VPS por decisión propia; descargarla a mano de vez en cuando.
- [ ] Revisar el Nginx de `patineteleon.es`: nombre de servidor duplicado (`conflicting server name`).

### Pronto
- [ ] Valores reutilizables: extenderlos a Compras (tienda de cada producto) y a Bases cuando tengan campos de texto repetibles; valorar un aviso de «hay valores por revisar» tras importar muchos elementos.
- [ ] Contactos: etiquetar varios a la vez (el borrado en bloque ya está hecho), fusión de duplicados y cumpleaños en el calendario.
- [ ] Importar los contactos reales desde Google Contacts o iCloud (`.vcf`) y comprobar etiquetas y fotos.
- [ ] Extender las actualizaciones en directo (SSE) a notas, prompts y contactos.
- [ ] Cuota de almacenamiento por usuario con aviso y límite.

### Más adelante
- [ ] Notas: probar los vídeos de YouTube incrustados en un navegador real con internet.
- [ ] Avisos push: acciones en el propio aviso («Marcar como pagado», «Posponer»), avisos para Compras y Bases si hace falta, y probar en el móvil real (Android e iPhone instalado).
- [ ] Recordatorios: probar los avisos y sus botones «Hecho/Posponer» en un móvil real (la repetición ya está hecha).
- [ ] Marcadores: importar/exportar HTML de favoritos del navegador y detectar enlaces rotos.
- [ ] SQLite, solo si hay decenas de miles de contactos o prompts (decidido: no migrar de momento).
- [ ] Pruebas automáticas de la API (crear, importar, borrar, permisos).
- [ ] Monitorizar el servicio `kookyecatcloud` con un chequeo externo (por ejemplo UptimeRobot).
- [ ] Prompts: las miniaturas del editor no abren el lightbox.
- [ ] Vínculo Prompts ↔ Código: que "Copiar o mover a…" y el borrado limpien los vínculos al momento (hoy se limpian al consultar), y contar los vínculos en Logros.
- [ ] Apariencia: revisar contraste de `--faint` y de las insignias de tipo en Claro con datos reales (hay algunos fondos de Prompts y Código que aún usan tonos oscuros fijos).

## Ideas de funcionalidades

### Archivos
- [ ] Versiones de archivo: guardar las últimas N versiones al sobrescribir y poder restaurarlas.
- [ ] Enlaces públicos más completos: límite de descargas y aviso de descarga (caducidad, contraseña y zona de gestión ya hechas: pestaña *Enlaces*).
- [ ] Detección de duplicados por hash, con opción de liberar espacio.
- [x] ~~Documentos al estilo Google Docs (editor rico, columnas, tablas, tareas, plantillas, versiones y papelera)~~ (12-11-2026). [ ] Quedan imágenes dentro de los documentos, encabezados/pies y números de página, comentarios, exportar a .docx/PDF y edición compartida.
- [x] ~~Importadores desde Notion, Evernote, Google Docs, Apple Notes y CSV con asignación de columnas~~ (pestaña *Importar*, 12-11-2026). [ ] Queda probarlos con exportaciones reales grandes (Notion con miles de páginas, .docx con formatos raros) y, opcional, importar notas de Obsidian/OneNote y marcadores HTML.
- [x] ~~Búsqueda en el contenido de notas y textos~~ (pestaña *Buscar*, 12-11-2026). [ ] Queda buscar dentro de PDF y documentos Office.
- [ ] IA: respuesta en streaming, búsqueda semántica con embeddings, rellenar campos con IA, transcribir audio (Whisper) y comprobar OpenCode Zen con una cuenta real.
- [ ] Vista previa de más formatos: PDF, Markdown, audio, vídeo con miniaturas y documentos Office.

### Fotos y galería
- [x] ~~Línea de tiempo por fecha EXIF y mapa si las fotos tienen GPS.~~ Hecho: Colecciones → Línea de tiempo (filtros por año, cámara y ubicación); el mapa ya existía.
- [x] ~~Álbumes inteligentes por cámara, año o ubicación.~~ Hecho: Colecciones → Inteligentes (el lugar se agrupa por coordenadas, sin nombre de ciudad).
- [x] ~~Descarga de álbumes en ZIP y álbumes compartibles con enlace.~~ Hecho: botones ZIP y Compartir en cada álbum.

### Contactos
- [ ] Fusión de duplicados. (Selección múltiple y borrado en bloque: hecho.)
- [ ] Cumpleaños en el calendario con recordatorio.
- [ ] Historial por contacto: notas, archivos vinculados y fecha del último contacto.
- [ ] Enlace de "mi tarjeta": página pública del contacto con código QR.

### Prompts
- [x] ~~Colecciones y versiones de un prompt, para comparar su evolución.~~ Hecho: las listas ya existían; ahora se pueden comparar versiones con las diferencias marcadas.
- [x] ~~Importar metadatos de ComfyUI directamente desde el PNG (workflow, seed, modelo).~~ Hecho (también Automatic1111/Forge): menú ⋯ → Crear desde imágenes.
- [x] ~~Plantillas con variables, por ejemplo `{sujeto}` y `{estilo}`, que rellenan el texto.~~ Ya existía con `{{variable}}` (valor por defecto, listas, texto largo, número y fecha).
- [x] ~~Estadísticas: modelos y herramientas más usados, prompts favoritos.~~ Hecho: menú ⋯ → Estadísticas.
- [x] ~~Prompts de cualquier tipo: mensaje de sistema, fragmentos, resultados con valoración y comparación, cadenas, plantillas, tokens, vistas guardadas, parecidos, exportar, compartir y envío a ComfyUI.~~ Hecho: ver «Prompts que no son de imagen» en el README.

### Gamificación
- [x] ~~Experiencia gamificada: logros por número de elementos y tiempo de uso, niveles, racha, retos semanales y cosméticos.~~ Hecho: pestaña Logros.
- [x] ~~Tetris con potenciadores ligados al progreso y tarjeta para compartir.~~ Hecho: pestaña Tetris.
- [ ] Ranking entre los usuarios de la instancia (de momento todo es personal).
- [x] ~~Sonidos y música en el Tetris.~~ Hecho: 3 pistas CC0 de FreePD (cambian con el nivel) y efectos sintetizados con Web Audio; botones de música y efectos y volumen, guardados en el navegador.

### Productividad
- [x] ~~Recordatorios y tareas vinculados a notas o contactos.~~ Hecho: botón Recordar en notas y Recordatorio en contactos (varios por elemento, con o sin fecha).
- [x] ~~Papelera con vaciado programado.~~ Hecho: días por usuario en Papelera y barrido en segundo plano (`TRASH_SWEEP_HOURS`).
- [x] ~~Portapapeles compartido entre dispositivos, con envío rápido de texto o archivos del móvil al PC.~~ Hecho: pestaña Portapapeles con aviso en directo.
- [x] ~~Compartir desde el móvil: que la PWA aparezca en el menú "Compartir" de Android para subir contenido.~~ Hecho (solo Android/Chrome; en iPhone, Atajos con token).

### Seguridad y administración
- [ ] Cuotas por usuario con avisos.
- [ ] Registro de actividad con filtros y alertas de inicios de sesión raros.
- [ ] Copias de seguridad desde la propia app: exportar todo en ZIP o programar copia a otro servidor.
- [ ] 2FA con TOTP, además de las passkeys.

### Tiempo real
- [ ] Actualizaciones en directo para notas, prompts y contactos.
- [ ] Edición colaborativa de notas entre usuarios.

## Prioridad sugerida
1. Copias de seguridad desde la propia app.
2. ~~Compartir desde el móvil.~~ Hecho.
3. ~~Importar metadatos de ComfyUI en prompts.~~ Hecho.

- [x] ~~Sección Juegos con estados, estadísticas, RAWG opcional, logros y tarjetas para compartir~~ Hecho: pestaña Juegos (`lib/games/index.js`, `public/js/games.js`), calendario «Juegos», 6 familias + 3 especiales + 2 retos, README y `RAWG_KEY`.
- [x] ~~2048 y Breakout con el diseño del Tetris~~ Hecho: `public/js/arcade.js`, endpoint `/api/game/arcade/:juego`, 13 familias + 4 especiales + 3 títulos + 8 retos nuevos, potenciadores por nivel y tarjeta con captura.

- [x] ~~Bases de datos con columnas propias y vistas de tabla y Kanban~~ Hecho: `lib/bases/`, `public/js/bases/`, un JSON por base, 5 familias + 2 especiales + título + 2 retos; convención de gamificación en `CLAUDE.md`.

- [x] ~~Módulo Código (editor con colores, números de línea y vista previa) y exportación de JSON por sección y completa~~ Hecho: `lib/codigo.js`, `public/js/codigo.js`, `lib/exportar/index.js`, `public/js/exportar/exportar.js`.
- [x] ~~Código como proyectos (carpetas, archivos, subida de archivos y ZIP, versiones con diff y restauración, vista web sin JavaScript)~~ Hecho: reescrito `lib/codigo.js` + `public/js/codigo.js`; 8 familias + 3 especiales + título + reto. Pendiente opcional: ramas, etiquetas de versión y búsqueda dentro de los archivos.

- [x] Copiar o mover entre Archivos y Código (fase 1), con deshacer de 1 minuto, previsualización, historial y logro «Mudanzas».
- [x] Copiar o mover desde Portapapeles, Notas y Contactos a Archivos y Código (fase 2).
- [ ] Bases: arrastrar para reordenar columnas (las filas ya se reordenan). La fórmula no puede usar columnas de otras bases salvo mediante un resumen.
- [x] Bases y Juegos en CSV, y arrastrar archivos a la pestaña Código en escritorio (fase 3). Pendiente: Código → Código.
- [x] Gamificación revisada: Portapapeles («Copión»), especial «Caja fuerte», títulos para todos los módulos y recuentos al instante.
- [x] Auditoría: el deshacer de Portapapeles/Notas ya no engorda ops.json; un envío que falla a medias se revierte; el icono de Mudanzas existía solo en el código.
- [ ] Código → Código todavía no.
- [ ] Al deshacer un movimiento, los vínculos con el calendario (Juegos, Notas, Contactos) no se restauran.
- [ ] La previsualización de contactos con foto convierte cada foto: lenta con muchos contactos.
- [ ] Los contadores de Mudanzas y Copión cuentan envíos y elementos sin límite de frecuencia: se pueden inflar a propósito.
- [ ] El PDF del servidor es siempre A4 (vertical u horizontal); no hay opción de otro tamaño ni portada. Las imágenes de notas máximo 30 por PDF.
- [ ] Reordenar arrastrando (compra, notas, marcadores) y deslizar filas para actuar: requieren guardar un orden manual en cada módulo (hoy no existe).
- [ ] Confeti al completar una lista de la compra: la compra no tiene lista de tareas que completar.
- [ ] «Deshacer» solo cubre archivos; notas (borrado definitivo), contactos, prompts y pagos no tienen aún restauración inmediata.
- [ ] Escritura optimista (marcar/guardar al instante y corregir si falla) y transición de tarjeta a ficha: cambios por módulo.
- [ ] Precarga al acercar el dedo, escritura optimista y modo sin conexión de Notas/Calendario con indicador de sincronización: sin hacer.
- [ ] Hojas inferiores: los selectores de fecha y los formularios con varios campos siguen como ventana.
- [ ] Inicio no está en la gamificación (no guarda datos propios, solo muestra los de otros módulos).
- [ ] Auditoría de contraste: quedan textos de 11–11,7 px en HUD de juegos y en tarjetas de Prompts en móvil, y falsos positivos de chips de calendario (color-mix) sin verificar a ojo.
