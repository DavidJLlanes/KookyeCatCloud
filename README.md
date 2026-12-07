<p align="center">
  <img src="docs/assets/cover-kcc-v2.webp" alt="KookyeCatCloud — Tus archivos y fotos. Siempre contigo." width="100%">
</p>

<h1 align="center">KookyeCatCloud</h1>

<p align="center">
  <strong>Tu nube, en tu servidor.</strong><br>
  Organiza tus archivos, guarda tus fotos y compártelos desde cualquier dispositivo.<br>
  Servidor de archivos y backup de fotos autoalojado, con una PWA instalable.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/LICENCIA-MIT-6366f1?style=for-the-badge" alt="Licencia MIT"></a>
  <a href="public/manifest.json"><img src="https://img.shields.io/badge/PWA-INSTALABLE-8b5cf6?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA instalable"></a>
  <a href="#despliegue-en-el-vps"><img src="https://img.shields.io/badge/ALOJAMIENTO-TU_SERVIDOR-3b82f6?style=for-the-badge" alt="Autoalojado en tu servidor"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A520.9-339933?logo=nodedotjs&logoColor=white" alt="Node.js 20.9 o superior">
  <img src="https://img.shields.io/badge/Express-4-555555?logo=express&logoColor=white" alt="Express 4">
  <img src="https://img.shields.io/badge/JavaScript-vanilla,_sin_build-f7df1e?logo=javascript&logoColor=black" alt="JavaScript sin build">
  <img src="https://img.shields.io/badge/HTML5-CSS3-e34f26?logo=html5&logoColor=white" alt="HTML5 y CSS3">
  <img src="https://img.shields.io/badge/PWA-Service_Worker-5a0fc8?logo=pwa&logoColor=white" alt="PWA con service worker">
  <a href="#webdav"><img src="https://img.shields.io/badge/WebDAV-COMPATIBLE-6366f1" alt="Compatible con WebDAV"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/WebAuthn-passkeys-0ea5e9" alt="WebAuthn / passkeys">
  <img src="https://img.shields.io/badge/AES--256--GCM-caja_fuerte-16a34a" alt="Cifrado AES-256-GCM">
  <img src="https://img.shields.io/badge/iCalendar-RFC_5545-f59e0b" alt="iCalendar RFC 5545">
  <img src="https://img.shields.io/badge/TOTP-RFC_6238-ef4444" alt="TOTP RFC 6238">
  <img src="https://img.shields.io/badge/sharp-WebP_%2F_HEIC-99cc00" alt="sharp">
  <img src="https://img.shields.io/badge/ffmpeg-opcional-007808?logo=ffmpeg&logoColor=white" alt="ffmpeg opcional">
  <img src="https://img.shields.io/badge/LibreOffice-opcional-18a303?logo=libreoffice&logoColor=white" alt="LibreOffice opcional">
  <img src="https://img.shields.io/badge/systemd-Nginx-000000?logo=nginx&logoColor=white" alt="systemd y Nginx">
</p>

<h3 align="center"><a href="#instalación">🚀 Instalar KookyeCatCloud</a></h3>

<p align="center">
  <a href="#qué-puedes-hacer">Funciones</a> ·
  <a href="#instalación">Instalación</a> ·
  <a href="#variables-de-entorno">Configuración</a> ·
  <a href="#actualizaciones">Actualizar</a> ·
  <a href="#seguridad">Seguridad</a> ·
  <a href="#estructura-del-proyecto">Estructura</a> ·
  <a href="#solución-de-problemas">Problemas</a> ·
  <a href="https://github.com/DavidJLlanes/KookyeCatCloud/issues">Reportar un problema</a>
</p>

---

**Tecnologías:** Node.js · Express 4 · JavaScript vanilla (sin framework ni paso de build) · PWA
(service worker, instalable en iPhone, Android y escritorio) · almacenamiento en archivos y JSON
(sin base de datos) · WebDAV · WebAuthn/passkeys · AES-256-GCM + scrypt · iCalendar (RFC 5545) ·
TOTP (RFC 6238) · sharp (WebP/HEIC) · exifr · exceljs · Leaflet + OpenStreetMap ·
ffmpeg y LibreOffice opcionales · systemd + Nginx.

**Etiquetas:** `self-hosted` `nextcloud-alternative` `file-server` `photo-backup` `pwa` `webdav`
`notes` `calendar` `ical` `prompt-manager` `passkeys` `webauthn` `encrypted-vault` `nodejs` `express`

## Contenido

- [Qué puedes hacer](#qué-puedes-hacer)
- [Instalación](#instalación) — [local](#arrancar-en-local) · [VPS paso a paso](#despliegue-en-el-vps) · [dominio, subdominio o subcarpeta](#en-qué-dirección-instalarla)
- [Funciones en detalle](#miniaturas) — archivos y fotos, [notas](#notas-editor-de-bloques), [calendario](#calendario), [prompts](#prompts-de-ia), [logros y Tetris](#logros-y-tetris), [bases](#bases), [código](#código), [exportar JSON](#exportar-json), [exportar a .txt, .md y PDF](#exportar-a-texto-markdown-y-pdf), [juegos](#juegos), [contactos](#contactos), [pagos](#pagos), [marcadores](#marcadores-web), [avisos push](#avisos-push), [sonidos](#sonidos), [foto de perfil](#foto-de-perfil), [valores reutilizables](#valores-reutilizables), [visor con zoom](#visor-con-zoom), [passkeys](#huella-y-face-id-passkeys), [caja fuerte](#caja-fuerte), [compartir](#compartir-con-usuarios), [actualización en directo](#actualización-en-directo)
- [Actualizaciones](#actualizaciones)
- [Variables de entorno](#variables-de-entorno)
- [Seguridad](#seguridad) · [Copias de seguridad](#copias-de-seguridad) · [Estructura del proyecto](#estructura-del-proyecto) · [Solución de problemas](#solución-de-problemas)

---

## Qué puedes hacer

| | |
| --- | --- |
| 📁 **Archivos organizados** | Gestiona carpetas, favoritos, papelera y descargas ZIP. |
| 📷 **Tu biblioteca de fotos** | Explora álbumes, línea de tiempo, álbumes inteligentes (año, cámara, lugar), datos EXIF y un mapa de fotos. Los álbumes se descargan en ZIP y se comparten con un enlace. |
| 🎬 **Vistas previas** | Consulta fotos, vídeos, audio y documentos desde el navegador, con zoom en las imágenes. |
| 🔗 **Compartir fácilmente** | Enlaces cortos de descarga (`/cloud/k3x9tq7mw2ab`) y de subida, con caducidad configurable o sin ella, contraseña opcional y código QR descargable. |
| 💻 **Acceso con WebDAV** | Conecta tu nube desde el explorador o una app compatible. |
| 📝 **Notas tipo Notion** | Editor de bloques con carpetas, colores, etiquetas y enlaces internos. |
| 🛒 **Lista de la compra** | Catálogo y compras compartidos, cantidades, categorías e imágenes con recorte cuadrado. |
| 📅 **Calendario** | Mes, semana, día y agenda con calendarios de colores, repetición y recordatorios. |
| ✨ **Prompts de IA** | Biblioteca con categorías, etiquetas, variables, imágenes de muestra, comparación de versiones, estadísticas y creación desde metadatos de imágenes de ComfyUI / Automatic1111. |
| 🏆 **Logros y Tetris** | Niveles y rangos, racha diaria, logros por cantidad de elementos (también Compra, favoritos, álbumes, Bases, Juegos, Pagos, Marcadores y Avisos), por uso y de seguridad, retos semanales, cosméticos y tres juegos (Tetris, 2048 y Breakout) táctiles y con música, con potenciadores que se desbloquean al subir de nivel. |
| 🎮 **Juegos** | Colección de videojuegos con carátulas, notas, horas, lista de deseos y backlog, estadísticas, búsqueda opcional con RAWG, logros propios y tarjetas para compartir de cada juego y de tu perfil. |
| 🗂️ **Bases** | Bases de datos propias al estilo Notion: columnas a tu medida (también fórmulas, relaciones y resúmenes), vistas de tabla, tablero, calendario, galería y línea de tiempo, plantillas, exportación CSV/JSON y logros propios. Cada base es su propio JSON. |
| </> **Código** | Proyectos tipo GitHub: carpetas y archivos, editor con colores, subida de archivos, carpetas y ZIP (con descompresión), versiones con comparación y restauración, vista web aislada (JavaScript solo si activas el interruptor) y descarga en ZIP. Límites: 50 MB y 1000 archivos por proyecto, 10 MB por archivo, 50 versiones. Con logros. |
| 💳 **Pagos** | Recordatorios de recibos, seguros y suscripciones: compañía, importe, frecuencia y próxima fecha; «Pagado» pasa al siguiente periodo (con deshacer) y el vencimiento aparece en el calendario. [Más](#pagos) |
| 🔖 **Marcadores web** | Favoritos con carpetas, colores y descripción; el icono de cada web se extrae solo (con defensa SSRF). Vista de tarjetas o lista deslizante. [Más](#marcadores-web) |
| 🔔 **Avisos push** | Notificaciones en el móvil u ordenador, con la app cerrada, de pagos, recordatorios del calendario y cumpleaños de contactos. Tú eliges qué avisa, a qué hora y cuándo no molestar. [Más](#avisos-push) |
| 🔊 **Sonidos suaves** | Sonidos de interfaz sintetizados (sin archivos de audio), con paquetes, volumen e interruptor para apagarlos. [Más](#sonidos) |
| 🧑 **Foto de perfil** | Recorte cuadrado antes de subirla; se guarda en WebP 300 × 300. [Más](#foto-de-perfil) |
| 📄 **Exportar a .txt, .md y PDF** | Notas, prompts, contactos, calendario, bases, juegos, compra y código, desde su menú ⋯. |
| 📤 **Exportar JSON** | Botón en la barra superior que exporta los datos de la sección abierta; ZIP con todos los JSON de la app para administración. |
| 👤 **Contactos** | Agenda al estilo Google Contacts: varios teléfonos, correos, direcciones, webs y fechas, con importación y exportación `.vcf`. |
| 📋 **Portapapeles compartido** | Deja texto o archivos desde un dispositivo y recógelos desde otro al instante. En Android, la app aparece en el menú «Compartir». |
| ⚡ **Actualización en directo** | La lista de archivos se refresca sola cuando llega algo por un enlace de subida o desde otro dispositivo, sin consultas periódicas. |
| 🔎 **Todo conectado** | Buscador global (Ctrl+K) y fechas de calendario para lo que subes o creas. |
| 🫆 **Huella y Face ID** | Entra sin contraseña con la biometría de tu móvil u ordenador (passkeys). |
| 🔒 **Caja fuerte** | Archivos cifrados con una contraseña propia, que se bloquea sola. |
| 👥 **Compartir** | Carpetas y archivos entre usuarios, de solo lectura o con edición; versiones de archivos de texto. |
| 🔐 **Control de tu cuenta** | Gestiona sesiones, verificación en dos pasos y tokens de aplicación. |
| 📲 **Instalable en el móvil** | PWA para iPhone y Android, con aviso cuando hay una versión nueva. |
| 🔄 **Calendario sincronizable** | Suscripción iCal de solo lectura, importación de `.ics` y festivos de España. |
| 🌐 **Cualquier dirección** | Dominio, subdominio o subcarpeta (`BASE_PATH`), sin tocar el código. |
| ♻️ **Autoactualización** | Script con vuelta atrás automática y temporizador systemd opcional. |

### Novedades

- **7 dic 2026 (mediodía)** · **Avisos en pila (estilo Sonner)**: varios avisos a la vez, el más nuevo delante y los anteriores asomando detrás (máximo 4; uno repetido no se duplica). Al pasar el cursor o mantener el dedo el montón se abre y el temporizador se detiene; al soltar sigue. Se cierran arrastrando hacia un lado o hacia abajo. «Deshacer» ya no se pierde al hacer otra acción. Archivos: `public/js/premium/pila.js`, `public/css/app/pila-avisos.css`, prueba `tests/ui/avisos.js`.
- **7 dic 2026 (tarde)** · **Contraste y texto pequeño** (a partir del informe del detector de `impeccable` y de una auditoría propia con navegador real, en Kookye y Alba): ningún texto de la interfaz baja ya de 12 px (11 px en las etiquetas de los juegos, que son muy apretadas); los textos tenues de las páginas públicas de compartir/subir suben de 3,9:1 a casi 6:1; en Alba, los tableros oscuros de los juegos tienen sus propios colores (antes el texto salía oscuro sobre negro), los botones activos usan el acento sólido, y las estadísticas, avisos de copias, direcciones y variables de prompts se leen bien (`public/css/app/temas-claros.css`). El azul eléctrico pasa de `#2f6bff` a `#2c64f2` para que el texto blanco sobre él llegue a 5:1.
- **7 dic 2026 (tarde)** · **Orden de las secciones**: Inicio pasa a ser el primer icono en móvil, y la barra lateral de escritorio sigue exactamente el mismo orden que la barra inferior del móvil (Inicio, Agenda, Archivos, Notas, Pizarra, Documentos, Dibujos, Prompts, Código, Compra, Pagos, Juegos, Bases, Contactos, Marcadores, Colecciones, Mapa, Tetris, 2048, Breakout, Logros, Caja, Clip, Buscar, Enlaces, Papelera, Recordatorios, Cuenta, Admin, Importar). Se quitan los títulos de grupo de la barra lateral («Espacio», «Biblioteca», «Sistema»), que ya no tenían sentido con un único orden. Si cambias el orden en uno, cámbialo también en el otro (`public/index.html`).
- **7 dic 2026 (mediodía)** · **Hojas inferiores y splash**: en móvil (≤ 640 px) los menús, los selectores, las confirmaciones cortas, el aviso de borrar con calendario y el menú de acciones de archivo suben desde abajo y se cierran arrastrando el asa, tocando fuera o con «atrás»; los formularios largos siguen como ventana y en escritorio no cambia nada (`public/js/nucleo/hoja.js`, `public/css/app/hoja.css`; un diálogo nuevo se hace hoja con `K.modal({ hoja: true })`). Splash de arranque con el logo, anillos y barra (`splash.js`, `splash.css`): sale una vez por sesión del navegador, se cierra al estar lista la app y respeta el ajuste «Animaciones». Prueba `tests/ui/hojas.js`.
- **7 dic 2026 (noche)** · **Marca, temas, tipografía e Inicio**: nuevo tema predeterminado **Kookye** (negro profundo y azul eléctrico, como la marca Kookye Cat) y nuevo tema claro **Alba** (superficies blancas, contraste AA, sombras suaves en capas); los anteriores siguen en Cuenta → Apariencia (Claro pasa a llamarse «Claro clásico»). Si ya habías elegido un tema, se respeta: elige Kookye o Alba en Cuenta. Fuentes propias incluidas en la app (Inter para la interfaz, Archivo para los títulos y JetBrains Mono para cifras; licencia OFL, en `public/vendor/fonts/`). Nueva pantalla **Inicio** (saludo según la hora, acciones rápidas, eventos de hoy, pendientes, notas recientes y progreso) que es ahora la primera sección al abrir la app. Foco visible con el color de marca y zonas táctiles de 44 px. Para que el código no necesite refactor: `npm run check` vigila el tamaño de los archivos (`scripts/comprobar/tamano.js`) y `scripts/herramientas/nuevo-modulo.js` crea el esqueleto correcto de un módulo nuevo.
- **7 dic 2026 (tarde)** · **Pack «premium» (tercera parte)**: «Deshacer» durante 8 s al enviar archivos a la papelera (un archivo o una selección), tirar hacia abajo para actualizar la sección abierta (móvil), imágenes que aparecen con fundido, avisos con icono de estado (check que se dibuja; exclamación en errores), modo oscuro con filo de luz y sombras en capas, y atajos al mantener pulsado el icono de la app (Notas, Compra, Calendario). Código en `public/js/premium/` (`deshacer.js`, `refresco.js`, `imagenes.js`, `avisos.js`). Pendiente, porque necesitan cambios en los datos de cada módulo: orden manual con arrastre, deslizar filas para actuar, escritura optimista y transición de tarjeta a ficha.
- **7 dic 2026 (noche)** · **Pack «premium» (segunda parte)**: fondo aurora sin desenfoque (mucho más ligero; se pausa con la pestaña oculta o el visor abierto), esqueletos de carga en secciones vacías que esperan al servidor, contadores que suben hasta su valor, confeti discreto al ganar logros, vibración y sonidos suaves (tarjeta «Sensaciones» en Cuenta; sonido desactivado por defecto; Safari en iPhone no permite vibrar), brillo que sigue al cursor en tarjetas y miniaturas (escritorio), deslizar desde el borde izquierdo para volver (cierra el diálogo, el visor o la nota abierta), foto que crece desde su miniatura al abrir el visor, estados vacíos con icono flotante y tipografía más cuidada (cifras tabulares, títulos equilibrados). Código en `public/js/premium/` y `public/css/app/premium.css`; prueba `tests/ui/premium.js`. Queda pendiente reordenar arrastrando y deslizar filas para actuar: necesitan un orden guardado en cada módulo.
- **7 dic 2026** · **Animaciones premium en toda la app**: cambio de sección con cascada y dirección según la pestaña, tarjetas y listas que entran una tras otra, ventanas y avisos con rebote y salida suave, respuesta al pulsar (todo lo clicable se hunde y rebota), interruptores con rebote y, en la barra de abajo y las pestañas, un gesto propio por sección (la campana se balancea, el engranaje gira, la lupa se agranda…) con anillo, halo y barrita de la sección activa. Solo se animan `transform` y `opacity`. Ajuste **Cuenta → Animaciones**: Completas, Suaves (solo desvanecimientos) o Desactivadas; si el sistema pide reducir el movimiento arranca en Suaves. Código en `public/css/app/movimiento.css` y `public/js/nucleo/movimiento.js`; `data-sin-mov` en un elemento lo excluye.
- **3 dic 2026** · **Pizarra: títulos largos**: una nota adhesiva con un título de más de 120 caracteres decía «Nota demasiado larga» aunque el límite real es mucho mayor; ahora se guarda entera (en las listas se sigue viendo solo el principio) y, si de verdad se pasa del tope, el aviso dice si es el título o el cuerpo.
- **17 nov 2026** · **Auditoría 20** (freno a las revisiones de RAWG, tipos permitidos al soltar eventos y selecciones grandes) · **Borrar con calendario o avisos**: al borrar una nota, un contacto, un archivo, un prompt, un pago o un juego que tiene un evento en el calendario o un recordatorio pendiente, la app lo dice y pregunta si se borran también (por defecto sí; si lo desmarcas, quedan en el calendario como eventos sueltos) · **Juegos: resincronizar con RAWG**: desde la ficha de un juego o desde el menú «⋯ → Resincronizar fechas con RAWG» (todos) se vuelve a mirar la fecha de salida y se propone cambiarla, con la opción de mover también su evento del calendario (y su aviso). No cambia nada sin que lo aceptes.
- **14 nov 2026** · **Auditoría 19 de seguridad y errores** (`docs/auditoria-errores.md`): un enlace de solo descarga ya no sirve para subir archivos; Node escucha solo en local por defecto (`LISTEN_HOST`); el buscador y la IA del administrador no incluyen los archivos de otras cuentas; la verificación en dos pasos limita los intentos también por cuenta y cada código vale una sola vez; WebDAV no sirve HTML/SVG como página activa; al borrar una cuenta se van sus enlaces y su calendario público; dos errores 500 y un cambio perdido en las cuentas corregidos. 8 pruebas de explotación nuevas (`tests/modulos/auditoria19.js`).
- **12 nov 2026 (tarde)** · **Auditoría del índice de Buscar/IA**: se comprobó con datos reales que cada módulo se encuentra (calendario, recordatorios, portapapeles, bloques sincronizados, documentos y código, bien). Dos fallos corregidos: lo **etiquetado no salía al buscar el nombre de la etiqueta** (los elementos guardan solo el id; ahora notas, prompts, contactos y calendario indexan «Etiquetas: …»), y los **recuentos de «cuántos»** contaban filas de bases y carpetas de notas como si fueran bases o notas (ahora solo cuentan elementos; las filas van aparte como «Filas»). Tres pruebas nuevas lo vigilan.
- **12 nov 2026 (tarde)** · **Respuestas de la IA más claras**: «Fuentes» ya no lista los 8 fragmentos que se recuperaron, sino solo los que la respuesta cita (si no cita ninguno, «Fuentes consultadas»); la **negrita** (`**así**`) de los modelos se pinta como negrita en vez de con asteriscos; y los resúmenes de la compra se llaman «Lista de la compra: todos los productos» y «…: pendientes de comprar».
- **12 nov 2026 (tarde)** · **La IA y Buscar ven casi toda la app**: se añaden como fuentes (con su filtro y su icono) **Juegos, Enlaces, Colecciones** (favoritos y álbumes), **Logros y nivel** y **Papelera**, y los **archivos que no son de texto** (fotos, vídeos, PDF, Office) se encuentran por su nombre y carpeta. Siguen fuera la caja fuerte (a propósito) y el Mapa (las coordenadas no son texto buscable). La IA todavía solo consulta: no crea ni cambia nada.
- **12 nov 2026 (tarde)** · **La IA y Buscar ya ven la lista de la compra**: no estaba entre las fuentes indexadas, así que «¿qué tengo en la lista de la compra?» respondía que no había nada. Ahora cada producto entra en el índice (con categoría, cantidad y si está pendiente) más dos resúmenes («pendientes» y «catálogo»), y «Lista de la compra» aparece como filtro en Buscar (`lib/busqueda/fuentes/compra.js`).
- **12 nov 2026 (tarde)** · **Foto de perfil en la cabecera**: en algunos arranques (sobre todo en escritorio, con la sesión ya abierta) el avatar se quedaba con la inicial porque la foto se pintaba antes de cargarse su script; ahora se pinta siempre.
- **12 nov 2026 (noche)** · **Cada icono de la barra inferior lleva al inicio de su sección**: pulsar Archivos desde una subcarpeta (o desde otra pestaña) vuelve a Inicio; Notas, Documentos, Bases y Código salen de lo abierto al listado; Buscar se vacía; Colecciones sale del álbum. Si lo abierto tiene cambios sin guardar no se sale: avisa y se queda (`public/js/app/inicio-seccion.js`).
- **12 nov 2026 (noche)** · **Espacio con recuentos**: además de lo que ocupa, cada sección dice cuántos elementos tiene (3 notas, 45 prompts, 2 bases · 120 filas, 12 elementos en la papelera…), y «Tus archivos» cuántos archivos hay de cada tipo.
- **12 nov 2026 (noche)** · **Botón «Preguntar a la IA»** en la barra superior, en todas las pestañas, con degradado (encoge con la pantalla: «IA» en tableta, solo el icono en móvil): abre Buscar directamente en modo IA.
- **12 nov 2026 (noche)** · **IA de Buscar arreglada y más ágil**: la respuesta no salía por un error de JavaScript al pintarla (`S is not defined`); corregido. «Ver modelos» y «Probar conexión» ahora aceptan respuestas comprimidas (la lista de OpenRouter es enorme), guardan la lista 10 min, comprueban la clave al instante (`/key`) antes de probar el modelo (máx. 30 s con mensaje claro) y muestran segundos de espera. Si un modelo «razona» y no deja texto se avisa, y preguntas como «¿Cuántas notas tengo?» reciben los recuentos reales. ESLint ahora también vigila `public/js` (identificadores sin definir) para que esto no vuelva a pasar.
- **12 nov 2026 (más tarde)** · **Rendimiento, accesibilidad y seguridad** (repaso con la guía [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) de Chrome y dos auditorías, la 16 y la 17):
  - **Carpetas enormes**: la lista de archivos se pinta por tandas y cede el hilo, así que una carpeta de 5.000 archivos pasa de ~6 s con la interfaz congelada a menos de 1 s.
  - **Diálogos y menús accesibles**: nombre y foco inicial seguros, el Tab no se escapa del diálogo, el foco vuelve a quien lo abrió, menús con flechas, Inicio/Fin y Esc. **El botón o gesto «atrás» del móvil cierra el diálogo abierto** en vez de sacarte de la app (y pregunta si hay cambios sin guardar). El Intro que confirma una palabra con teclados japonés, chino o coreano ya no ejecuta acciones por error.
  - **Seguridad**: cabeceras `Permissions-Policy` y `Cross-Origin-Opener-Policy` y `form-action 'self'` en la CSP; barridos de expresiones regulares que podían bloquear el servidor con textos enormes (ahora `npm run check` los vigila con un escáner); el análisis de las importaciones corre en un hilo aparte y las altas simultáneas respetan los límites. Las barras de desplazamiento y los selectores nativos siguen el tema oscuro o claro.
- **12 nov 2026 (tarde)** · **Documentos**: pestaña nueva con un editor de texto enriquecido (formato, columnas, tablas, tareas, plantillas) cómodo en móvil y escritorio. Y en el móvil la barra de formato de notas y documentos se acopla sobre el teclado para no chocar con el menú de copiar/cortar.
- **12 nov 2026 (mediodía)** · **Importar**: pestaña nueva para traer notas y tablas desde Notion, Evernote, Google Docs, Apple Notes y CSV (con asignación de columnas a base nueva, base existente o contactos). Primero se revisa lo encontrado y luego se confirma.
- **12 nov 2026 (mañana)** · **Buscar y preguntar a la IA**: pestaña nueva *Buscar* con búsqueda en todo (notas, prompts, bases, código, contactos, calendario, pagos, recordatorios, marcadores, portapapeles y archivos de texto) sin IA, con extractos marcados, filtros por módulo y tolerancia a acentos, plurales y erratas · opcional: conecta tu propia clave de OpenAI, Anthropic, Google, OpenRouter (modelos gratis), OpenCode Zen, Groq, Mistral, DeepSeek, xAI, Ollama o cualquier API compatible para **preguntar sobre tus datos** (con fuentes citadas) y **resumir fichas** · 
- **12 nov 2026** · **Zona Enlaces**: una pestaña nueva para ver y gestionar todos los enlaces que has creado (descarga, subida y prompts): buscar, filtrar por tipo y estado, copiar, abrir, QR, cambiar caducidad o contraseña, poner nombre y revocar (también deslizando) · 
- **11 nov 2026 (tarde)** · **Enlaces cortos y QR**: los enlaces de descarga ahora son `…/cloud/k3x9tq7mw2ab` (12 letras y números al azar), con caducidad a tu medida (1 hora, 1 día, 7, 30, 90, 365, «otro plazo» o sin caducidad, y se puede cambiar después) y un **código QR** descargable en PNG · **Notas**: columnas con listas, tareas e imágenes dentro y elegir qué vista de una base se ve en la nota · **Bases**: relaciones de doble sentido, agrupar la tabla por una columna, fila de totales y arrastrar filas para reordenarlas · **Pagos**: gráfico del gasto del año y documentos adjuntos (póliza en PDF o imagen) · **Deslizar para eliminar** en móvil (Pagos, Recordatorios, Marcadores, Prompts y filas de Bases) · logros nuevos para todo ello.
- **11 nov 2026** · **Notas con más bloques**: desplegables, columnas, índice automático, ecuaciones LaTeX, diagramas Mermaid, incrustados (YouTube, mapas, PDF), una base dentro de la nota y bloques sincronizados entre notas · **Plantillas de fila en Bases y botones de plantilla en Notas** («Nueva reunión» con su estructura) · **Recordatorios que se repiten** (diario, semanal, mensual, «el primer lunes», anual) con botones «Hecho» y «Posponer» en el aviso · **Bases más potentes**: vistas de calendario, galería y línea de tiempo, fórmulas, relaciones entre bases y resúmenes, columnas de correo, teléfono y archivo, cambio de tipo de columna y varios filtros y órdenes por vista · nueva sección **Recordatorios** (con su propio JSON, creables desde notas, contactos, archivos, prompts y marcadores, calendario opcional y avisos push para todos los navegadores) · subida de imágenes optimizada en Notas para PC, Android e iPhone y visor de imágenes en la propia app · tarjetas de Compra arregladas en escritorio · nuevos logros y trofeos (Calculista, Tejedor de datos, Todas las perspectivas, Memoria de elefante…) · dos auditorías de errores y seguridad: `npm audit` a 0, rutas de archivo y claves especiales sin errores 500, importación de bases grandes · código de Bases y Notas troceado en carpetas.
- **9 nov 2026** · Avisos push (pagos, calendario y contactos) con ajustes por sección, horas y horario de silencio · Pagos · Marcadores web con favicon automático · Sonidos suaves · Foto de perfil con recorte cuadrado (WebP 300 × 300) · contraseñas de 8 a 72 caracteres, HSTS y errores sin rutas del servidor · recorrido de seguridad documentado en [`docs/auditoria-errores.md`](docs/auditoria-errores.md) (siete auditorías) · pruebas por módulo en `tests/modulos/` (98 pruebas de humo).
- **4 nov 2026** · Persistencia a prueba de fallos: lectura que distingue «no existe» de «ilegible», copias `.bak`, escritura atómica y borrados con copia de 30 días.

Licencia [MIT](LICENSE): úsalo, modifícalo o redistribúyelo libremente, con o sin fines
comerciales, siempre que mantengas el aviso de copyright.


### Capturas

![Archivos con carpetas y fotos](docs/capturas/archivos.png)

*Archivos: carpetas, miniaturas de fotos y filtros por tipo. Arrastra para mover y el menú ⋮ aparece en cada elemento.*

## Instalación

**Requisitos:** Node.js 20.9 o superior y npm. Opcionales: `ffmpeg` (miniaturas de vídeo) y
`libreoffice` (vista previa de documentos Office). En producción, un VPS Linux con systemd,
Nginx y un certificado HTTPS (necesario para la PWA, las passkeys y WebDAV desde Windows).

### Arrancar en local

```bash
git clone https://github.com/DavidJLlanes/KookyeCatCloud.git
cd KookyeCatCloud
npm install
INSECURE_COOKIES=1 DATA_DIR=./storage npm start
```

Abre `http://localhost:4000`. En el primer arranque se crea el usuario `admin` y su
contraseña se imprime **una sola vez** en la consola; cámbiala desde la pestaña **Cuenta**.

`INSECURE_COOKIES=1` es necesario en local porque la cookie de sesión lleva el flag
`Secure` y el navegador la descartaría sobre `http://`.

### Despliegue en el VPS

Ejemplo con la app en `/opt/filecloud` y los datos en `/data/storage` (cambia las rutas a tu gusto;
p. ej. `/var/www/tu-dominio/cloud`). Los pasos, en orden:

```bash
# 1. Node.js 20 o superior (Debian/Ubuntu)
curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt install -y nodejs git

# 2. Código
git clone https://github.com/DavidJLlanes/KookyeCatCloud.git /opt/filecloud
cd /opt/filecloud

# 3. Dependencias (como root: el usuario del servicio no tiene carpeta personal)
npm ci --omit=dev

# 4. Configuración
cp .env.example .env      # y rellena JWT_SECRET con: openssl rand -hex 32
nano .env                 # DATA_DIR, PORT, BASE_PATH, ADMIN_PASSWORD…
```

Después crea el usuario, el servicio (siguiente apartado) y el bloque de Nginx. Al terminar,
abre la dirección: el usuario `admin` se crea en el primer arranque y su contraseña (la de
`ADMIN_PASSWORD` o una aleatoria) aparece en `journalctl -u filecloud -n 50`.

#### systemd — `/etc/systemd/system/filecloud.service`

El servicio corre con un usuario del sistema sin privilegios, no con `root`:

```bash
useradd --system --no-create-home --shell /usr/sbin/nologin filecloud
mkdir -p /data/storage
chown -R filecloud:filecloud /data/storage /opt/filecloud
```

```ini
[Unit]
Description=KookyeCatCloud
After=network.target

[Service]
Type=simple
User=filecloud
WorkingDirectory=/opt/filecloud
EnvironmentFile=/opt/filecloud/.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=/data/storage /opt/filecloud /var/backups/kookyecatcloud

[Install]
WantedBy=multi-user.target
```

`ProtectSystem=strict` deja todo el sistema de archivos en solo lectura salvo lo indicado en
`ReadWritePaths`: si cambias `DATA_DIR` en el `.env` a una ruta distinta de `/data/storage`,
actualiza también esta línea o el servicio no podrá escribir ahí. Lo mismo vale para `COPIAS_DIR` (la carpeta de la
copia de seguridad, `/var/backups/kookyecatcloud` por defecto): tiene que estar en `ReadWritePaths` y existir antes de
arrancar el servicio. En un servicio que ya funciona, sin tocar su unidad:
`sudo systemctl edit kookyecatcloud` y pega `[Service]` con `ReadWritePaths=/var/backups/kookyecatcloud`; después
`sudo systemctl restart kookyecatcloud`.

```bash
systemctl daemon-reload && systemctl enable --now filecloud
```

#### Nginx

```nginx
server {
    listen 443 ssl http2;
    server_name tu-dominio.com;

    ssl_certificate     /etc/letsencrypt/live/tu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tu-dominio.com/privkey.pem;

    # Las subidas llegan hasta 5 GB: sin esto Nginx corta en 1 MB
    client_max_body_size 5G;
    proxy_read_timeout 600s;
    proxy_request_buffering off;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 80;
    server_name tu-dominio.com;
    return 301 https://$host$request_uri;
}
```

`X-Forwarded-For` importa: el servidor tiene `trust proxy` activado y el limitador de
intentos de login usa la IP real del cliente.

Certificado gratuito con Let's Encrypt: `apt install certbot python3-certbot-nginx && certbot --nginx -d tu-dominio.com`.

#### En qué dirección instalarla

La app no lleva ningún dominio escrito: todo se calcula a partir de la dirección desde la que
la abres, así que sirve igual en `djl.com.es`, en `davidjllanes.es` o en un subdominio como
`cloud.davidjllanes.es`. Para esos casos basta el bloque de Nginx de arriba cambiando
`server_name` (y el certificado).

Para colgarla de una **subcarpeta** (`davidjllanes.es/cloud`) define el prefijo en el `.env`:

```ini
BASE_PATH=/cloud
```

y en el `server` de ese dominio añade un `location` que **conserve** el prefijo (sin barra
final en `proxy_pass`):

```nginx
    location ^~ /cloud/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host              $host;
        proxy_set_header X-Real-IP         $remote_addr;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    location = /cloud { return 301 /cloud/; }
```

Con `BASE_PATH` la app, el manifest de la PWA, el service worker, la cookie de sesión, los
enlaces compartidos (`/cloud/s/…`, `/cloud/u/…`) y WebDAV (`/cloud/dav/`) cuelgan todos de
ese prefijo. Fuera de él el servidor responde 404. Cada instalación necesita su propio
proceso, puerto y `DATA_DIR`.

`^~` evita que otro `location` de expresión regular del mismo dominio (por ejemplo uno que sirva
estáticos como `.js` o `.css`) se adelante y deje de pasar las peticiones a Node. Tras instalarla
comprueba que `https://tu-dominio.com/cloud/.env` **no** devuelve el archivo.

## Miniaturas

La cuadrícula de fotos pide `/api/thumb`, que genera un WebP de 480 px con **sharp** y lo
cachea en `.thumbs/` (fuera de `DATA_DIR`, para que no aparezca en los listados). La clave de
caché incluye tamaño y `mtime`, así que al reemplazar una foto su miniatura se regenera sola.

`sharp` está declarado como dependencia **opcional** y necesita **Node ≥ 20.9**. Si no se
instala, la app sigue funcionando: la cuadrícula muestra las imágenes originales, solo que
descargando muchos más bytes. Para comprobarlo:

```bash
node -e "console.log(require('sharp').versions)"
```

La caché se puede borrar en cualquier momento, se reconstruye sola:

```bash
rm -rf /opt/filecloud/.thumbs/*
```

## Multimedia

| Formato | Miniatura | Reproducción |
|---|---|---|
| Imágenes (jpg, png, webp, gif, bmp, avif) | sharp | directa |
| **HEIC/HEIF** (fotos de iPhone) | sharp | convertida a WebP al vuelo y cacheada |
| **Vídeo** (mp4, mov, mkv, webm, m4v, ogv) | fotograma con ffmpeg | `<video>` con salto por rangos |
| **Audio** (mp3, m4a, flac, wav, ogg, opus, aac) | — (distintivo) | `<audio>` |

El salto en el vídeo funciona porque el servidor de ficheros de Express ya responde `206 Partial
Content`. Para las miniaturas de vídeo hace falta ffmpeg en el servidor:

```bash
apt install ffmpeg
```

Sin él, los vídeos salen con su distintivo de color y todo lo demás sigue igual. `DISPLAY_MAX`
(2200 px por defecto) limita el tamaño de la conversión HEIC para pantalla.

## Fotos: agrupación y EXIF

El botón del calendario, junto al selector de vista, agrupa por **mes y año** con una cabecera por
grupo; el año se destaca solo cuando cambia. Se vuelve a "todas seguidas" con el mismo botón, y la
preferencia se recuerda en el dispositivo. Las carpetas van en su propio grupo, arriba.

La fecha que manda es la de **captura del EXIF**, no la del archivo: subir hoy una foto de 2019 no
debe colocarla en el mes actual. Si una foto no trae EXIF, se usa su fecha de archivo.

Leer el EXIF de cientos de fotos en cada listado sería insufrible, así que `GET /api/photometa`
cachea fecha y coordenadas en `.thumbs/exif-cache.json`, con la misma clave que las miniaturas
(ruta + tamaño + mtime). La primera vez tarda; después responde en milisegundos. La rejilla se
pinta antes de pedirlas y se reordena cuando llegan.

En el visor, el botón de información abre el panel de detalles de la foto: fecha, cámara, objetivo,
exposición (0,004 s se muestra como 1/250), diafragma, ISO, focal, dimensiones y software. Si la
foto guarda coordenadas, aparece un enlace a **Google Maps** y las coordenadas en decimal.

Se lee con **exifr** (sin dependencias propias). Esa misma caché de coordenadas es la que
aprovecha el mapa de fotos (siguiente sección) para no releer el EXIF de todo el árbol.

## Línea de tiempo y álbumes inteligentes

En **Colecciones** hay dos pestañas nuevas que trabajan sobre *todas* las fotos de tu nube, estén en la
carpeta que estén:

- **Línea de tiempo**: las fotos ordenadas por fecha de captura (EXIF), agrupadas por mes, con filtros
  por año, cámara y «con ubicación». Se pintan por tramos mientras haces scroll, así que aguanta
  bibliotecas grandes. El botón *Guardar como álbum* convierte lo que estás viendo en un álbum normal.
- **Inteligentes**: tarjetas que se forman solas **por año**, **por cámara** y **por lugar**, más dos
  grupos para revisar («sin ubicación» y «sin fecha de captura»). Al abrir una se ve su cuadrícula y se
  puede guardar como álbum. Los lugares se agrupan por coordenadas (celdas de unos 25 km) y se nombran
  con ellas; hay un enlace para verlos en OpenStreetMap. No se consulta ningún servicio externo.

Las dos usan `GET /api/photoindex`, que devuelve para cada foto su fecha, cámara y coordenadas apoyándose
en la misma caché de EXIF del mapa (`.thumbs/exif-cache.json`): la primera vez tarda si hay miles de
fotos, después es inmediato. La caché de versiones anteriores se relee una vez para añadir la cámara.
Tope de `PHOTOS_INDEX_LIMIT` (50000) fotos, de más recientes a más antiguas.

## Álbumes: ZIP y enlace público

Dentro de un álbum, **ZIP** descarga todas sus fotos en un archivo (`GET /api/albums/<id>/zip`) y
**Compartir** crea un enlace público `/s/<token>` con la misma galería que las carpetas compartidas, con
caducidad y contraseña opcional. En un enlace de álbum no hay rutas: quien lo recibe solo puede pedir
fotos del álbum por su nombre (si dos coinciden se numeran, `foto (2).jpg`), nunca salir de ahí. Si el
álbum se borra, el enlace deja de funcionar. Los enlaces aparecen en *Enlaces* con su tipo y descargas.

## Zonas seguras en móvil

La app declara `viewport-fit=cover` y barra de estado translúcida, así que el contenido llega
hasta los bordes físicos de la pantalla. Para que no quede **debajo** de la barra de estado o de
la barra de gestos, los márgenes salen de cuatro variables:

```css
--safe-top: env(safe-area-inset-top, 0px);
--safe-bottom: env(safe-area-inset-bottom, 0px);
--safe-left / --safe-right
```

Se usan en la cabecera (que crece lo que ocupe la barra de estado), la pantalla de entrada, el
visor, las ventanas, el panel de detalles, las barras flotantes y la navegación inferior. En un
equipo sin muesca valen 0 y no cambia nada.

Van por variable y no por `env()` suelto a propósito: así se pueden **simular** en una prueba
—redefiniéndolas a 47 px— y medir si algo se solapa, que es como se verificó.

El botón de cerrar del visor mide 48×48 en móvil, va destacado sobre el resto y nunca lo tapa el
nombre del archivo, por largo que sea.

## Mapa de fotos

Pestaña **Mapa** con las fotos que guardan coordenadas, sobre Leaflet + OpenStreetMap.

Leaflet va **alojado aquí** (`public/vendor/leaflet/`, 185 KB): ningún CDN. Lo único que sale
fuera son los tiles del mapa, y por eso `img-src` de la CSP incluye el servidor de tiles —es la
única excepción de imágenes de toda la aplicación (la otra es `frame-src`: `youtube-nocookie.com`, solo para los vídeos incrustados en Notas). Se cambia de proveedor con `TILE_URL` y `TILE_ATTR`, y el
permiso de la CSP se deriva solo de esa URL.

Los puntos cercanos se agrupan en círculos con el número de fotos; al acercar se separan. La
agrupación es propia, por rejilla, para no añadir otra librería. El globo muestra miniatura,
nombre, fecha y carpeta, con un botón que abre la foto en el visor, navegando por todas las
fotos ubicadas ordenadas por fecha.

`GET /api/photomap` recorre el árbol entero reutilizando la caché de EXIF, así que la segunda
vez es inmediato. Tope de `MAP_LIMIT` (5000) fotos.

Sobre privacidad: tus fotos y tus coordenadas **no** salen de tu servidor. El servidor de tiles
solo sabe qué cuadrantes del mapa pides, como cualquier mapa web.

## Visor de documentos

| Tipo | Cómo se muestra |
|---|---|
| **PDF** | visor propio del navegador, en un marco |
| **Markdown** | intérprete propio (ver abajo) |
| **Texto y código** (txt, json, log, js, css, py, yml…) | monoespaciado, con tope de `TEXT_MAX` |
| **CSV / TSV** | tabla, hasta 500 filas |
| **Hojas de cálculo** (xlsx, xlsm, xls, ods) | rejilla de verdad: columnas, filas y pestañas de hoja |
| **Documentos y presentaciones** (docx, doc, pptx, ppt, odt, odp, rtf) | convertidos a PDF con LibreOffice y cacheados |

Las hojas de cálculo **no** se convierten a PDF: eso las pagina y dejan de parecer una hoja.
Se leen con **exceljs** y se devuelven como datos, y el cliente pinta la rejilla con letras de columna,
números de fila, cabeceras fijas al desplazar y una pestaña por hoja. Solo lectura. Se muestran los
valores ya calculados de las fórmulas, las fechas en formato español y los anchos de columna del
original. Topes: `SHEET_MAX_ROWS` (2000) y `SHEET_MAX_COLS` (60), con aviso si se recorta.

Los `.xls` y `.ods` antiguos no los abre exceljs: LibreOffice los pasa a xlsx primero y el
resultado queda cacheado.

Para los documentos de Office hace falta LibreOffice en el servidor:

```bash
apt install -y libreoffice --no-install-recommends
```

Sin él, esos archivos muestran un aviso claro y el botón de descarga; todo lo demás funciona igual.
Cada conversión usa un perfil de usuario propio (`-env:UserInstallation`) porque dos LibreOffice
a la vez con el mismo perfil chocan. `GET /api/capabilities` dice qué hay disponible, y el cliente
lo usa para no prometer una vista previa que no existe.

El intérprete de Markdown es propio y **devuelve nodos del DOM, nunca cadenas de HTML**: un archivo
que contenga `<script>` se ve como texto, no se ejecuta. Cubre encabezados, negrita, cursiva,
tachado, código en línea y en bloque, listas con un nivel de anidado, citas, reglas, tablas y
enlaces (solo `http`, `https` y `mailto`, con `rel="noopener noreferrer"`).

De los archivos grandes solo se lee el principio (`TEXT_MAX`, 512 kB por defecto): un log de 2 GB
no puede tumbar el servidor. El visor avisa de que está recortado.

Nota sobre el PDF: se sirve **sin** la directiva `sandbox` que llevan las demás vistas previas,
porque el visor del navegador no arranca dentro de un documento aislado. Corre en su propio
proceso y no tiene acceso a la sesión.

## WebDAV

`https://tu-dominio.com/dav/` con tu usuario y contraseña de siempre. Cada uno ve su propia
raíz, igual que en la web, y las carpetas internas (`.trash`, `.notes`) quedan fuera.

- **Windows** — Explorador → Este equipo → Conectar a unidad de red
- **macOS** — Finder → Ir → Conectarse al servidor (⌘K)
- **Android** — FolderSync o similar, para que el móvil suba las fotos solo

Métodos: OPTIONS, PROPFIND, GET/HEAD, PUT, DELETE, MKCOL, MOVE, COPY, PROPPATCH y LOCK/UNLOCK.
Los bloqueos son simbólicos: se conceden y se recuerdan pero no impiden nada. Se anuncian porque
sin ellos Windows monta la unidad en solo lectura.

Va montado **antes** del analizador de JSON a propósito: si no, un cliente que suba un `.json`
con `Content-Type: application/json` haría que Express se comiera el cuerpo y el PUT escribiera
un archivo vacío. La comprobación de contraseña con bcrypt se cachea 5 minutos porque montar una
unidad dispara decenas de peticiones seguidas.

Dos cosas de Windows que conviene saber: exige HTTPS con certificado válido para autenticación
básica (aquí lo hay), y trae un límite de 50 MB por descarga que se sube en el registro
(`HKLM\SYSTEM\CurrentControlSet\Services\WebClient\Parameters\FileSizeLimitInBytes`).

## Espacio de trabajo: notas, calendario, prompts y contactos

Cuatro módulos que comparten **etiquetas de color**, **fechas de calendario** y el **buscador
global**. Todo lo que subes o creas puede llevar una fecha, y esa fecha aparece como evento
en el calendario con un enlace de vuelta al elemento.

| Módulo | Qué guarda | Dónde |
| --- | --- | --- |
| Notas | Un `.md` por nota + `index.json` con la estructura | `<usuario>/.notes/` |
| Calendario | Calendarios, eventos y tareas | `<usuario>/.kcc/calendar.json` |
| Prompts | Un `.json` por prompt + imágenes WebP | `<usuario>/.kcc/prompts/` |
| Contactos | Todos los contactos en un solo archivo | `<usuario>/.kcc/contacts.json` |
| Etiquetas | Lista de etiquetas con color | `<usuario>/.kcc/labels.json` |
| Valores reutilizables | Catálogo de valores por campo (modelo, plataforma, empresa…) | `<usuario>/.kcc/valores.json` |
| Copia de seguridad | Un `.tar.gz` diario sin cifrar durante 14 días, fuera de la web (no está en `DATA_DIR`) | `COPIAS_DIR` (`/var/backups/kookyecatcloud/`) |

Todo está oculto al explorador de archivos y a WebDAV (son carpetas con punto). Para las
copias de seguridad, ver «Copias de seguridad» más abajo.

### Etiquetas de color

Se escriben donde haga falta (nota, prompt, evento) y se crean al vuelo con Enter. Son las
mismas en todas partes: renombrar una o cambiarle el color lo cambia en todos los módulos a la
vez, y borrarla la quita de todo lo que la usaba. Se gestionan desde el menú “⋯” de Prompts o de Contactos, el
panel de etiquetas del Calendario o el buscador (Ctrl+K → “Gestionar etiquetas”).

### Valores reutilizables

Los campos de texto que se repiten entre elementos se **guardan al escribirlos** para volver a elegirlos y no duplicar
variantes: modelo, herramienta e idioma (Prompts); plataformas, géneros, estudio, saga, tienda y etiquetas (Juegos);
empresa, cargo, departamento, ciudad, provincia y país (Contactos); etiquetas (Código). No se aplica a nombres propios,
notas, enlaces, fechas, cifras ni a ubicaciones largas del calendario.

- **Se unifican solos** las variantes que solo cambian en mayúsculas, acentos, espacios, guiones o coma/punto decimal:
  «Claude Sonnet 5.5», «claude  sonnet 5,5» y «CLAUDE-SONNET 5.5» son el mismo valor. No se mezcla lo que cambia el
  significado («PS4» y «PS5», «4.5» y «5.5», «C» y «C++»).
- **Las erratas solo se sugieren**: «claude sonet 5.5» avisa «¿Quisiste decir «Claude Sonnet 5.5»?» con un botón para usarlo;
  nunca se cambia sin que lo decidas.
- **Pantalla de revisión** (Cuenta → Valores reutilizables, o Ctrl+K → «Revisar valores repetidos»): propone unir los
  grupos de valores repetidos o parecidos que ya tenías, y lista todos los valores de cada campo para renombrarlos,
  unirlos o quitar los que no usa nadie. Nada cambia sin tu confirmación.
- **Todos son clicables**: un valor en una tarjeta, ficha o fila filtra ese módulo por él, desde cualquier sitio.

Para desarrolladores: `lib/valores/index.js` es un servicio compartido (como las etiquetas). Cada módulo registra sus campos con
`valores.registra({ campo, modulo, prop, etiqueta, multiple, uso, renombra })`, llama a `valores.aplica(user, modulo, obj)`
antes de guardar y, en el cliente, usa `K.campoValor()` en el formulario, `K.chipValor()` para mostrar el valor y
registra `K.filtros.<modulo> = (prop, valor) => …`. La normalización (`public/js/valores/clave.js`) es el mismo archivo
en servidor y navegador. Datos en `<usuario>/.kcc/valores.json`.

### Buscador global (Ctrl+K)

Un solo cuadro que busca en archivos, notas (título y contenido), prompts, contactos y eventos, y que
también crea cosas (“Nuevo prompt”, “Nuevo contacto”, “Nuevo evento”…) y salta entre secciones. Se abre con
**Ctrl+K** (⌘K en Mac) o desde el botón de la barra lateral.

### Fecha en el calendario

- **Al borrar**: si lo que se borra (nota, contacto, archivo, prompt, pago, juego) tiene un evento en el calendario o un recordatorio pendiente, un diálogo lo enseña y pregunta si se borran también. Si no, quedan sueltos (el evento sigue en el calendario sin apuntar a lo borrado, el recordatorio sin vínculo). API: `POST /api/calendar/dependientes` y `/desvincula`.

- **Al subir archivos**: en la barra de subida hay un interruptor *“Poner fecha de subida en
  el calendario”*. Con pocos archivos cada uno tiene su evento; con una subida grande se crea
  un solo evento para la carpeta. El interruptor se recuerda; la fecha vuelve a ser “hoy” en
  cada subida.
- **En un archivo ya subido**: menú del archivo → *“Fecha en el calendario…”* (poner,
  cambiar o quitar). Si el archivo se renombra o se mueve, el evento lo sigue; si va a la
  papelera, el evento desaparece.
- **En un prompt o una nota**: interruptor en el editor / propiedades de la nota.
- **Desde el calendario**: mover un evento de un prompt o una nota (arrastrándolo o
  editándolo) actualiza la fecha en su ficha, y borrarlo la quita de la ficha. Pulsar el
  origen en el evento abre el prompt, la nota o la carpeta del archivo.

Los eventos nacidos de un origen van a calendarios de sistema (*Prompts*, *Notas*,
*Archivos*) que se pueden recolorear o ocultar, pero no borrar.

## Calendario

Vistas **mes, semana, día y agenda**; varios calendarios con color; eventos de día completo,
multidía y **tareas** con casilla; **repetición** (diaria, semanal con días, mensual, anual,
hasta una fecha o N veces) y edición de “solo este evento” o “todos”; **recordatorios** (avisos
en la propia app y notificación del navegador si das permiso); lugar, descripción, etiquetas y
color propio por evento.

- **Arrastrar** una pastilla en la vista mes la mueve de día; en semana/día se arrastra para
  mover (también a otro día), con el borde inferior para cambiar la duración, y arrastrando en
  un hueco vacío se crea un evento con ese rango.
- Las fechas se guardan **sin zona horaria**, tal y como las ves: un evento “a las 9:00” sigue
  siendo a las 9:00 aunque cambie el horario de verano.
- Mini-calendario lateral con puntos en los días con eventos, filtro por etiquetas y búsqueda.
- **Tareas sin fecha**: una lista lateral donde apuntas tareas sin día ni hora. Se arrastran a un
  día (todo el día) o a una hora de la vista semana/día para programarlas, y de vuelta a la lista
  para quitarles la fecha.
- **Festivos de España**: calendario opcional (menú “⋯” → *Festivos de España…*) con los festivos
  nacionales y los de tu comunidad autónoma. Se calculan para cualquier año (la Semana Santa sale
  de la fecha de Pascua), sin servicios externos. Son orientativos: cada comunidad publica su
  calendario oficial y los festivos locales no están incluidos.
- **Importar .ics** (Google Calendar, Apple, Outlook…): se interpreta en el navegador, así que las
  horas en UTC o con zona horaria pasan a tu hora local. Admite eventos y tareas, todo el día,
  repeticiones (diaria, semanal con días, mensual, anual), excepciones, instancias modificadas y
  avisos. Volver a importar el mismo archivo no duplica nada.
- **Suscripción iCal de solo lectura** (menú “⋯” → *Suscribirse desde otro calendario…*): genera un
  enlace privado `…/ical/<token>.ics` para ver tu calendario en Google Calendar, Apple Calendar u
  Outlook. El token es de 256 bits, se puede regenerar o apagar, y puedes elegir qué calendarios
  incluir. Google actualiza estos enlaces cada cierto número de horas.


![Calendario mensual con eventos y tareas](docs/capturas/calendario.png)

*Vista mensual con eventos y tareas sin fecha en la columna izquierda. Cambia entre mes, semana, día y agenda.*

## Prompts de IA

Biblioteca pensada para guardar muchos prompts (aguanta decenas de miles: el índice vive en
memoria y cada prompt es un archivo propio).

- **Clasificación**: categorías en **árbol** (con emoji y color), **listas** (agrupan prompts de
  cualquier categoría: un proyecto, un cliente), etiquetas de color, **tipo** (imagen, texto,
  código, vídeo, audio, agente), **estado** (borrador / probando / final / archivado), **modelo** (GPT, Claude, FLUX…) y **herramienta** (Midjourney, ComfyUI, Cursor…) por separado,
  idioma, valoración de 1 a 5, favorito, fijado y color de tarjeta.
- **Imágenes de muestra**: hasta **10 por prompt**. Se convierten a **WebP**, se reducen a
  **1600 px** como máximo por el lado mayor y se genera una miniatura de 480 px. Se pueden
  arrastrar, pegar (Ctrl+V), reordenar, elegir portada y poner pie de foto. Requiere `sharp`
  (ver *Miniaturas*). Máximo 15 MB y 64 megapíxeles por imagen de origen.
- **Variables y plantillas con formulario**: al copiar, la app abre un formulario con un campo por
  variable y una vista previa del resultado. Sintaxis dentro del texto:
  `{{nombre}}` (campo de texto) · `{{nombre=valor}}` (con valor por defecto) ·
  `{{tono=formal|cercano|técnico}}` (lista desplegable; la primera opción es la predeterminada) ·
  `{{detalle:largo}}` (varias líneas; también `:numero` y `:fecha`). Una variable repetida se
  pide una sola vez, se rellena también en el prompt negativo y la app recuerda los últimos
  valores de cada prompt.
- Prompt negativo, notas, parámetros (seed, steps, aspect ratio…) y fuente.
- **Historial** de versiones del texto (las 30 últimas) para volver atrás, y **Comparar versiones**:
  eliges dos versiones (o la actual) y se marcan por palabras lo quitado y lo añadido en título, prompt
  y prompt negativo.
- **Crear desde imágenes de ComfyUI / Automatic1111** (menú ⋯): eliges hasta 20 imágenes y se crea un
  prompt por imagen leyendo sus metadatos compatibles. De **ComfyUI** se interpreta el workflow API o
  visual; de **Automatic1111 / Forge** se lee `parameters`. También se reconocen algunos formatos JSON
  de otras herramientas y metadatos EXIF/XMP. Se recuperan prompt, negativo, modelo, semilla, pasos,
  CFG, sampler, scheduler, tamaño, LoRA y otros parámetros. La imagen queda de muestra (WebP) y el
  nombre del archivo como fuente. Si un editor o una red social eliminó los metadatos, la imagen se
  salta. Los workflows solo se leen como datos; nunca se ejecutan.
  También se leen los nodos personalizados `AcademiaSD_PositivePrompt` y `AcademiaSD_NegativePrompt`;
  los valores de pasos y CFG conectados mediante `AcademiaSD_SwitchAny` se toman de su entrada de
  datos, evitando confundirlos con el selector. El JSON del grafo no se usa como texto del prompt.
- Al adjuntar una imagen con metadatos compatibles en el editor, se completan los campos vacíos.
  Los modelos y herramientas admiten valores propios:
  puedes guardarlos con **Añadir a opciones** y seguirán en las sugerencias para futuros prompts.
- **Estadísticas** (menú ⋯): totales, valoración media, los más copiados, los que no usas, creados por
  mes y reparto por herramienta, modelo, tipo, estado, categoría, etiqueta y lista. Las filas de
  herramienta, modelo, tipo y estado filtran la biblioteca al pulsarlas.
- **Vistas** en tarjetas, lista o **tablero por estado** (arrastrando entre columnas), orden por
  fecha, título, valoración o uso, filtros combinables, **selección múltiple** con acciones en
  lote y **papelera** con restauración. En las tarjetas, la fecha vinculada al calendario se mantiene
  en una sola línea; el chip del modelo se reduce cuando falta espacio.
- **Ficha con propiedades**: categoría, listas, tipo, estado, modelo, herramienta y etiquetas van
  en filas con su título, y cada valor es un botón que filtra la biblioteca por él.
- **Ficha adaptable a móvil y escritorio**: en pantallas amplias, la galería y los detalles se
  muestran en dos columnas con desplazamiento independiente; en móvil y pantallas estrechas,
  se apilan y se desplaza la ficha completa, con el cierre flotante siempre accesible.
  El prompt, el negativo, las propiedades y los parámetros conservan su altura completa,
  sin comprimirse ni quedar recortados. Los bloques de texto no añaden desplazamiento interno,
  y los títulos, modelos y parámetros largos se ajustan al ancho disponible.
- **Importar / exportar** en JSON (hasta 5000 por importación), o pegando texto con prompts
  separados por una línea `---`.

### Prompts que no son de imagen

La ficha se adapta al **tipo** (Imagen, Texto, Código, Vídeo, Audio, Agente, Fragmento, Otro):

- **Mensaje de sistema** (texto, código, agente, otro) además del mensaje de usuario; el prompt
  negativo solo aparece en imagen, vídeo y audio; los parámetros sugieren nombres según el tipo
  (`temperature`, `seed`, `fps`…). Una **estimación de tokens** (≈ 4 caracteres por token) se ve
  al editar y en la ficha.
- **Plantillas de inicio**: rol-tarea-contexto-formato, resumir, razonar paso a paso, extraer JSON,
  reescribir, revisión de código, agente con herramientas y descripción de imagen.
- **Fragmentos reutilizables**: crea prompts de tipo *Fragmento* (roles, reglas, estilos) y úsalos en
  cualquier otro con `{{@nombre-del-titulo}}`. Se sustituyen al copiar, exportar y compartir
  (hasta 3 niveles). El botón **@ Fragmento** del editor los inserta.
- **Rellenar y copiar**: las `{{variables}}` también valen en el mensaje de sistema; el formulario
  muestra sistema y usuario y copia cada uno por separado.
- **Resultados guardados**: por prompt, hasta 30 respuestas con modelo, entrada de prueba,
  valoración y marca de **la mejor**; botón **Comparar** para verlas en columnas.
- **Cadenas**: un prompt puede enlazar hasta 20 pasos; **Ejecutar cadena** los muestra uno a uno
  para copiarlos en orden.
- **Parecidos**: al guardar avisa si ya existe un prompt con ≥ 60 % de palabras en común, y la ficha
  lista los parecidos.
- **Vistas guardadas**: en la barra lateral, `+` guarda la búsqueda y los filtros actuales con un nombre.
- **Exportar** (menú ⋯, ficha o selección): JSON (reimportable), Markdown o *instrucciones
  personalizadas* (texto listo para ChatGPT, Proyectos de Claude, GPTs o Gems).
- **Compartir con enlace**: página pública de solo lectura `/p/<id>` (sin iniciar sesión) con botón de
  copiar por bloque; caduca en 7/30/90 días o nunca, se revoca desde el mismo diálogo y tiene límite
  de peticiones. Se comparten texto, parámetros y notas, no las imágenes ni los resultados.
- **Enviar a ComfyUI** (opcional): con `COMFY_URL` definida, el menú ⋯ → *Workflow de ComfyUI…*
  guarda un workflow (formato API) con marcadores `%PROMPT%`, `%NEGATIVE%`, `%SEED%` y
  `%P:parametro%`; en la ficha de un prompt de imagen, **Generar en ComfyUI** añade el resultado
  como imagen del propio prompt. Tiempo máximo: `COMFY_TIMEOUT_S` (240 s por defecto).


![Biblioteca de prompts con estados y categorías](docs/capturas/prompts.png)

*Biblioteca de prompts con estado (borrador o listo), categorías y vistas guardadas.*

## Logros y Tetris

Dos pestañas, **Logros** y **Tetris**, para que usar la app tenga recompensa. Todo es personal: cada cuenta tiene
lo suyo, guardado en `<usuario>/.kcc/game.json`. El servidor es quien calcula y concede los puntos
(`lib/game/`), así que no se pueden falsear desde el navegador.

### Cómo funciona

Hay dos monedas de progreso:

- **XP (experiencia)**: sube tu **nivel** (del 1 al 100) y tu **rango**.
- **Monedas**: se ganan jugando al Tetris y con los retos, y se gastan en **cosméticos**.

**Cómo ganas XP**

| Fuente | Cuánto |
| --- | --- |
| Logros | 50 / 150 / 400 / 1000 / 2500 XP por tramo (bronce, plata, oro, platino, diamante); 100 XP por cada logro especial |
| Primera visita de cada día | Bono de `20 + 2 × días de racha` XP (la racha cuenta hasta 30) |
| Tiempo de uso | 1 XP por minuto con la app abierta y activa, hasta 120 XP al día |
| Retos semanales | 120, 180 o 260 XP según la dificultad, y 300 XP más si completas los tres |
| Partidas de Tetris | `10 + puntos / 200` XP por partida (máximo 160) |

**Niveles y rangos.** La XP necesaria crece poco a poco: nivel 5 ≈ 485 XP, nivel 10 ≈ 2 100, nivel 20 ≈ 8 000,
nivel 50 ≈ 44 000 y nivel 100 ≈ 156 000. Los rangos son: Novato (1), Aprendiz (5), Explorador (10), Organizador
(15), Archivista (20), Curador (30), Maestro (40), Sabio (50), Gran maestro (65), Leyenda (80) y Mítico (100).

### Cómo conseguir los logros

Los logros están en la pestaña **Logros** y se conceden solos en cuanto cumples la condición; sale un aviso en
pantalla. Hay 22 familias con 5 tramos cada una, y siete logros especiales.

| Grupo | Logro | Qué hacer (tramos) |
| --- | --- | --- |
| Contenido | Coleccionista de archivos | Tener 10 · 100 · 500 · 2 000 · 10 000 archivos |
| | Ojo de fotógrafo | Guardar 10 · 100 · 500 · 2 000 · 10 000 fotos |
| | Cuaderno lleno | Escribir 5 · 25 · 100 · 400 · 1 500 notas |
| | Biblioteca de prompts | Guardar 5 · 25 · 100 · 500 · 2 500 prompts |
| | Agenda con vida | Guardar 5 · 25 · 100 · 400 · 1 500 contactos |
| | Siempre a tiempo | Crear 5 · 25 · 100 · 400 · 1 500 eventos de calendario |
| | Orden y etiquetas | Crear 3 · 10 · 25 · 60 · 150 etiquetas |
| | Compartir es vivir | Crear 1 · 5 · 20 · 50 · 150 enlaces para compartir |
| Uso | Tiempo bien invertido | Usar la app 1 · 5 · 20 · 60 · 200 horas |
| | Hábito | Entrar 3 · 10 · 30 · 100 · 365 días distintos |
| | Sin parar | Racha de 3 · 7 · 14 · 30 · 100 días seguidos |
| | Ascenso | Llegar al nivel 5 · 10 · 25 · 50 · 100 |
| | Cazador de retos | Completar 1 · 5 · 20 · 60 · 200 retos semanales |
| | Con estilo | Tener 1 · 3 · 6 · 12 · 20 cosméticos |
| | Presumir un poco | Compartir 1 · 3 · 10 · 30 · 100 tarjetas |
| Tetris | Jugón | Jugar 1 · 10 · 50 · 200 · 1 000 partidas |
| | Récord personal | 1 000 · 5 000 · 15 000 · 40 000 · 100 000 puntos en una partida |
| | Constructor | Limpiar 50 · 500 · 2 500 · 10 000 · 50 000 líneas en total |
| | Cuatro de golpe | Hacer 1 · 10 · 50 · 200 · 1 000 Tetris (4 líneas a la vez) |
| | Cadena de combos | Combo de 3 · 5 · 8 · 12 · 20 |
| | Aprendiz de mago | Usar 1 · 20 · 100 · 500 · 2 500 potenciadores |
| | Cofre de monedas | Ganar 100 · 500 · 2 500 · 10 000 · 40 000 monedas en total |

**Logros especiales** (los marcados con 🔒 son secretos hasta que los consigues):

- **Primer paso**: entrar por primera vez.
- **Todoterreno**: tener al menos un elemento en archivos, notas, prompts, contactos, calendario y etiquetas.
- 🔒 **Noctámbulo**: usar la app entre medianoche y las 5.
- 🔒 **Madrugador**: usarla entre las 5 y las 7.
- 🔒 **Maratón**: pasar 3 horas en un mismo día dentro de la app.
- 🔒 **Finde productivo**: entrar un sábado y un domingo.
- 🔒 **Cero errores**: terminar una partida de Tetris sin que se llene el tablero y con 1 500 puntos o más.

Los recuentos de contenido los hace el servidor; los archivos y fotos se vuelven a contar como mucho cada 10
minutos para no recorrer el disco a cada rato. Si acabas de subir algo, el logro puede tardar un poco en salir.

### Racha, tiempo y retos

- **Tiempo de uso**: la pestaña avisa cada minuto mientras está visible y hay actividad reciente (un toque, una
  tecla…). El servidor no admite más tiempo del que ha pasado de verdad.
- **Racha diaria**: entrar al menos una vez al día la mantiene. Cada 7 días seguidos ganas un **escudo** (máximo
  2) que salva la racha si te saltas un día.
- **Retos semanales**: cada semana (de lunes a domingo) hay 3 retos, uno de contenido (subir fotos, escribir
  notas, crear eventos…), uno de uso (minutos o días de la semana) y uno de Tetris (partidas, líneas, Tetris,
  potenciadores o puntos). El objetivo se adapta a tu nivel. Recompensa: 120 XP y 15 monedas, 180 XP y 30
  monedas, o 260 XP y 50 monedas; con los tres hechos, bono de **300 XP y 100 monedas**.
- **Cosméticos**: se compran con monedas, algunos exigen cierto nivel y los marcos se desbloquean al subir de
  nivel. Hay piezas del Tetris (Clásico, Neón, Pastel, Retro, Hielo, Lava, Oro macizo), fondos del tablero,
  marcos de perfil y títulos. Se equipan desde la pestaña Logros.
- **Tarjeta para compartir**: genera una imagen PNG (tu perfil y logros, o tu puntuación del Tetris con el
  tablero final) que se comparte con el menú del sistema, se descarga o se copia.

### Tetris

Partidas de **3 minutos** (también acaban si se llena el tablero). Lleva reserva, sombra de caída, giro con
empuje contra paredes, T-spin, combos, Tetris consecutivos y tablero limpio. Cada 8 líneas sube el nivel de la
partida y la caída se acelera.

**Controles**

| | Táctil | Teclado |
| --- | --- | --- |
| Mover | Arrastra la pieza con el dedo; sigue al dedo columna a columna | ← → |
| Girar | Un toque | ↑ o X (Z gira al revés) |
| Bajar | Arrastra hacia abajo | ↓ |
| Soltar de golpe | Golpe rápido hacia abajo | Espacio |
| Reservar | Golpe rápido hacia arriba, o tocar el cuadro de Reserva | C o Mayús |
| Potenciador | Botones sobre los controles | 1-7 |
| Pausa | Botón de pausa (también se pausa al salir de la pestaña) | P o Esc |

En el móvil también hay botones (◀ ▶ ⟳ ▼ ⤓ ⇄) que se pueden mantener pulsados; se ocultan en el ordenador.
El gesto vale en toda la zona de juego, no solo sobre el tablero.

**Energía y potenciadores.** Limpiar líneas carga la barra de **energía** (máximo 5): 1 unidad cada 5 líneas, más
1 extra con un Tetris o un T-spin. La energía se gasta en potenciadores, que se desbloquean con tu nivel en la app,
así que cuanto más la uses, más alta será la puntuación posible:

| Potenciador | Nivel | Energía | Efecto |
| --- | --- | --- | --- |
| Limpieza | 3 | 2 | Elimina las 2 filas de abajo |
| Congelar | 5 | 1 | Detiene la caída 6 segundos |
| +15 s | 8 | 2 | Añade 15 segundos al reloj |
| Barra | 10 | 1 | La siguiente pieza será la barra larga |
| Puntos x2 | 15 | 2 | Doble puntuación durante 10 segundos |
| Deshacer | 20 | 3 | Devuelve la última pieza colocada |
| Rayo | 25 | 2 | Borra la columna más alta |

**Pasivos** (actúan solos desde que los desbloqueas): Reloj de arena (nivel 4, +10 s al empezar), Cargador
rápido (7, energía cada 4 líneas), Maestro del combo (11, combos +50 %), Segundo aire (16, una vez por partida
se limpian 8 filas si te quedas sin sitio), Reloj de oro (22, +20 s), Golpe cuádruple (28, Tetris +50 %) y
Lluvia de monedas (35, +50 % de monedas).

**Recompensa de cada partida**: XP `10 + puntos / 200` (máximo 160) y monedas `puntos / 500 + líneas / 10`
(máximo 120). El servidor comprueba la partida y rechaza resultados imposibles (puntos o líneas que no caben en
el tiempo jugado, o partidas encadenadas demasiado rápido).

**Iconos**: de [game-icons.net](https://game-icons.net) (Lorc, Delapouite y Carl Olsen, licencia
**CC BY 3.0**). Están reunidos en `public/vendor/gameicons/gameicons.svg`, con su `LICENSE.txt`.

### Música y sonido del Tetris

La música son tres pistas de dominio público (CC0) de Kevin MacLeod / FreePD, en `public/audio/` (créditos en
`CREDITS.txt`). Cambian según el nivel de la partida (tranquila, chip y trance) y suenan algo más rápido en los
últimos 20 s. Los efectos (mover, girar, líneas, Tetris, potenciadores, cuenta atrás y fin) se sintetizan con Web
Audio, sin archivos. El botón 🔊/🔇 junto al de pausa (en Tetris, 2048 y Breakout) silencia o reactiva música y efectos, y
se guardan en el navegador junto con el volumen de la pantalla de inicio. El service worker no cachea `/audio/`.

### Medallas y vitrina de trofeos

Cada logro es una **medalla hexagonal**: el borde indica el tramo (bronce, plata, oro, platino, diamante) y el fondo la categoría. Al conseguir uno, un aviso con su medalla aparece incluso durante las partidas. En **Logros → Resumen** hay una **vitrina de trofeos** con una copa por categoría (Archivista, Constancia, Tetris, 2048, Breakout, Arcade y Jugador) cuyo color es el tramo medio de sus logros; la copa de diamante brilla. Las tarjetas para compartir usan las mismas medallas.

### Logros de toda la app

Además de Archivos, Fotos, Notas, Prompts, Contactos, Calendario, Etiquetas, Enlaces, Juegos, Bases y Código, ahora hay logros para:

- **Compra**: *Despensa organizada* (productos en el catálogo: 5 / 25 / 100 / 300 / 1000) y *Compra hecha* (compras marcadas como hechas: 5 / 30 / 150 / 600 / 2500).
- **Favoritos** (*Lo mejor de lo mejor*) y **Álbumes** (*Curador de álbumes*).
- **Seguridad** (categoría y copa nuevas): *Fortaleza* (verificación en dos pasos y huella o Face ID) y los especiales *Doble cerradura* y *Entrada biométrica*.
- **Especial** *Gran exposición*: un álbum con 50 fotos o más.
- **Títulos nuevos**: *Despensa llena*, *Curador de álbumes* y *Guardián*, y dos retos semanales más (compras y favoritos).
- **Portapapeles** (*Copión*): elementos guardados en la vida de la cuenta, 5 / 25 / 100 / 300 / 1000 (no baja al caducar ni al borrar). Cuenta también para un reto semanal.
- **Mudanzas** (título *Mudanzas completas*) y el reto semanal *Haz {n} envío(s) entre secciones*.
- **Títulos nuevos** para Juegos (*Coleccionista*), Contactos (*Amigo de todos*), Etiquetas (*Orden perfecto*), Enlaces (*Anfitrión*), Favoritos (*Lo mejor de lo mejor*) y Portapapeles (*Copión profesional*). Ahora todos los módulos tienen al menos un título.
- **Especial** *Caja fuerte*: configurar la bóveda con su contraseña.
- Los recuentos se recalculan al instante tras cada cambio en la API (la caché de 45 s solo evita recalcular en las lecturas).

### 2048 y Breakout

**Controles**: un deslizamiento mueve el 2048 una sola vez (levanta el dedo para el siguiente movimiento, como en el original). En los tres juegos, el botón 🔊/🔇 junto a la pausa silencia o reactiva música y efectos.

Dos juegos más con el mismo diseño que el Tetris (pestañas **2048** y **Breakout**, pantalla completa, música y sonidos compartidos, pausa automática al salir de la pestaña). Sus partidas dan XP y monedas, cuentan para los retos y logros, y se pueden compartir como imagen (con una captura del tablero final).

- **2048**: desliza el dedo sobre el tablero (o usa las flechas / WASD) para unir fichas iguales. Sin límite de tiempo; la partida termina cuando no quedan movimientos o la terminas tú. Cada fusión carga energía (5 como máximo).
- **Breakout**: arrastra el dedo (o el ratón / las flechas) para mover la pala y toca para lanzar. 3 vidas, niveles con patrones distintos, ladrillos de doble golpe a partir del nivel 3 y cápsulas que caen de algunos ladrillos. Cada ladrillo carga energía.
- **Potenciadores** (se gastan con energía y se desbloquean con el nivel de la cuenta; teclas 1-9):

| Juego | Activos (nivel · coste) | Pasivos (nivel) |
|---|---|---|
| 2048 | Deshacer (2 · 1), Limpiar 2 y 4 (4 · 2), Puntos x2 (8 · 2), Mezclar (11 · 2), Pausa de fichas (15 · 2), Subir (20 · 3) | Buen comienzo (5), Cargador rápido (9), Golpe de suerte (13), Segundo aire (18), Maestro de fusiones (24), Lluvia de monedas (35) |
| Breakout | Bola lenta (3 · 1), Pala ancha (5 · 1), Multibola (8 · 2), Bola de fuego (12 · 2), Red (16 · 2), Puntos x2 (20 · 2), Vida extra (25 · 3) | Pala grande (4), Cargador rápido (7), Vida de reserva (10), Maestro del combo (14), Red de seguridad (18), Lluvia de monedas (35) |

- **Logros nuevos**: 2048 (*Cuadrícula viciosa*, *Suma y sigue*, *Potencias de dos*, *Fusionista*, *Alquimista*), Breakout (*Rompe-muros*, *Demoledor*, *Pared abajo*, *Nivel tras nivel*, *Sin rasguños*, *Ingeniero de bolas*) y Arcade (*Sala de recreativas* con todas las partidas y *Jugador completo* por probar los tres juegos). Especiales: *Salón recreativo* (jugar a los tres), *¡2048!* (formar la ficha 2048), *Barrido total* (secreto: 5 niveles seguidos de Breakout sin perder una vida) y *Maestro recreativo* (secreto: 5000 puntos en cada juego). Títulos nuevos: *Señor de las potencias*, *Rompemuros* y *Rey de la recreativa*.
- **Retos semanales**: ahora el reto de juegos puede ser de Tetris, 2048 o Breakout (partidas, fusiones, ladrillos, potenciadores o puntuación).
- **Cosméticos**: las skins de piezas colorean también las fichas del 2048 y los ladrillos del Breakout, y los fondos cambian el tablero de los tres juegos.
- **Antitrampas**: el servidor valida duración, movimientos, ladrillos y puntuación máxima posibles, y exige un tiempo mínimo entre partidas del mismo juego.


![Pantalla de logros con nivel, retos y vitrina de trofeos](docs/capturas/logros.png)

*Nivel, retos semanales y vitrina de trofeos. Los logros se desbloquean mientras usas la app.*

## Juegos

Pestaña **Juegos** para llevar tu colección: **Próximos**, **Deseados** (lista de deseos), **Pendientes** (backlog), **Jugando**, **Jugados** y **Abandonados**.

- **Datos por juego**: título, carátula, plataformas, géneros, estudio, saga, fecha de salida, nota personal (0-10), reseña, lo mejor/lo peor, etiquetas, horas (y sesiones), fechas de inicio y fin, % completado, rejugadas, prioridad, físico/digital, tienda, precio pagado y objetivo, prestado a y enlace. Al pasar un juego a *Jugando* o *Jugado* se rellenan solas las fechas.
- **Sesiones**: «Sesión» suma horas y mueve el juego a *Jugando* si estaba pendiente o deseado.
- **Búsqueda automática (opcional)**: con `RAWG_KEY` en el `.env` (clave gratuita de rawg.io) se busca el juego y se rellenan título, plataformas, géneros y carátula. Sin clave se añade a mano. Las carátulas se guardan en WebP.
- **Carátula**: súbela desde el formulario de añadir o editar; en un juego ya existente, **Buscar en RAWG** (con `RAWG_KEY` válida) rellena carátula y datos.
- **Borrar**: si el juego tiene evento en el calendario se pregunta si se borra también (ver «Fecha en el calendario»).
- **Calendario**: la fecha de salida puede crear un evento en el calendario *Juegos* (se crea solo para todos los usuarios).
- **Estadísticas**: juegos, jugados, horas, nota media, backlog, gasto, euros por hora, horas por género, jugados por año y mejor valorados.
- **Exportar/importar**: JSON y CSV (compatible con hojas de cálculo). La importación evita duplicados por título y plataforma.
- **Resincronizar con RAWG**: en la ficha de un juego vinculado, **Resincronizar fecha**; en el menú «⋯», **Resincronizar fechas con RAWG** revisa todos los vinculados (hasta 150 de una vez). Si ha cambiado la fecha de salida se te propone el cambio, juego a juego, y si el juego tiene evento en el calendario, también moverlo (conserva la hora y sus avisos). Nada se aplica sin aceptarlo. Con la clave limitada por RAWG se avisa y se repite más tarde.
- **Almacenamiento**: `<tu carpeta>/.kcc/games/data.json` y `covers/` (un JSON por usuario, sin SQLite).
- **Compartir**: desde la ficha, **Tarjeta** crea una imagen 1080×1350 del juego (carátula, nota, horas, estado, reseña) y **Mi perfil** crea una con tus totales, géneros con más horas, mejor valorados y logros. Se descargan, copian o comparten desde el móvil.

### Logros de Juegos

| Logro | Cómo se consigue |
|---|---|
| Colección gamer | Juegos en tu colección (5 / 25 / 100 / 300 / 1000) |
| Jugador de fondo | Juegos terminados (3 / 15 / 50 / 150 / 400) |
| Horas de vicio | Horas registradas (10 / 100 / 500 / 2000 / 10000) |
| Crítico de sofá | Juegos con reseña (1 / 10 / 40 / 120 / 300) |
| Lista infinita | Juegos en deseados (3 / 15 / 40 / 100 / 250) |
| Platino | Juegos al 100 % (1 / 5 / 20 / 60 / 150) |
| Arqueólogo retro | Un juego anterior al año 2000 |
| Todas las plataformas | Juegos en 5 plataformas distintas |
| Una más y a dormir (secreto) | Una sesión de 6 horas o más |

Retos semanales nuevos: añadir juegos a la colección y registrar horas jugadas.

## Bases

Bases de datos propias al estilo Notion: tú defines las columnas y las miras como **tabla**, **tablero Kanban**, **calendario**, **galería** o **línea de tiempo**.

- **Tipos de columna**: texto, número, fecha, casilla, selección, etiquetas, enlace, **correo**, **teléfono**, **archivo** (de tu carpeta Archivos), **fórmula**, **relación** con otra base y **resumen** de las filas relacionadas. El tipo de una columna de datos **se puede cambiar**: los valores se convierten al guardar, avisa de los que no caben y deja una copia de la base 30 días (`.kcc/borrados/bases-antes-de-convertir/`).
- **Fórmulas**: `{Precio} * {Cantidad}`, `SI({Hecha}; "Listo"; "Pendiente")`, `DIAS({Vence}; HOY())`… con operadores, textos, fechas y unas 35 funciones en español (ayuda en el editor, botón «Comprobar»). Analizador propio, sin `eval`; los errores salen como `#DIV/0`, `#REF`… sin romper la tabla. Renombrar una columna actualiza las fórmulas que la usan.
- **Relaciones y resúmenes**: una columna de relación enlaza filas de otra base (o de la misma); un resumen cuenta, suma, promedia, da mínimo o máximo, valores distintos o % de casillas marcadas de lo enlazado. Si se borra una fila enlazada, el enlace desaparece solo.
- **Vistas** (hasta 12 por base): tabla, tablero (agrupado por una selección), calendario mensual con detalle del día, galería con portada (columna Archivo) y línea de tiempo con zoom (inicio y fin opcional). Cada vista guarda **varios filtros** (unidos con «y»/«o»), **varios criterios de orden** y las **columnas que muestra**. Las vistas guardadas antes siguen funcionando.
- **Relaciones de doble sentido**: al crear una relación marca *Doble sentido* y la otra base (o la misma) recibe una columna inversa que se mantiene sola: lo que enlazas en un lado aparece en el otro, también al crear filas y al quitar enlaces. Se puede dejar de sincronizar sin perder ninguna de las dos columnas (`lib/bases/doble.js`).
- **Tabla más potente**: *Agrupar las filas por* cualquier columna (grupos plegables con su contador; las selecciones respetan el orden y el color de sus opciones), **fila de totales** al pie con una operación por columna (contar, con valor, vacías, distintos, suma, media, mínimo, máximo, % marcadas) guardada en la vista, y un asa ⠿ para **arrastrar filas** y reordenarlas con ratón o con el dedo (`POST /api/bases/<id>/orden`; solo cuando la vista no tiene orden por columna ni agrupación).
- **Plantillas de fila**: guarda una fila como molde («Nueva reunión», «Tarea semanal») desde la ficha (*Guardar como plantilla*) o desde *Plantillas*. Cada plantilla tiene icono, nombre y valores por columna; las fechas aceptan `{{hoy}}`, `{{manana}}`, `{{semana}}` y `{{mes}}`. Salen como botones junto a «Nueva fila» en todas las vistas (hasta 3 más un gestor), hasta 20 por base, y al usarlas se abre la ficha de la fila nueva. Se guardan en la propia base (`plantillas`); al borrar una queda copia 30 días.
- Plantillas de base: proyectos, tareas, libros, gastos, clientes o vacía (con vistas de calendario ya montadas). Hasta 60 bases, 30 columnas y 5000 filas por base.
- Edición directa en la tabla; pulsa el lápiz para abrir la ficha de la fila.
- Exporta a CSV (Excel, con `;`, incluye el valor de las columnas calculadas) o JSON, e importa el JSON (sin relaciones ni resúmenes, que apuntan a bases de la copia original).
- **Un JSON por base**: `<tu carpeta>/.kcc/bases/<id>.json`. Las columnas calculadas no se guardan: se calculan al leer.
- API: `/api/bases` (lista, crear, esquema, filas, `move`, `orden`, `formula` para comprobar una fórmula, exportar, importar).
- Código: `lib/bases/` (modelo, fórmulas, cálculo, relaciones, conversión, CSV, rutas) y `public/js/bases/` (estado, datos, una vista por archivo, editores). Pruebas en `tests/modulos/bases.js`.
- **Logros de Bases** (además de lo siguiente: *Ida y vuelta*, *A mano*, *Por grupos* y *Sumas y sigue*, un reto de reordenar y el título *Ida y vuelta*): 7 familias (Arquitecto de datos, Registro tras registro, Esquema a medida, Maestro del tablero, Tarea cumplida, **Calculista**, **Tejedor de datos**), 3 especiales (Esquema completo, Gran biblioteca, **Todas las perspectivas**), los títulos «Arquitecto de datos» y «Hechicero de fórmulas», 3 retos y la Copa del Arquitecto.
- Convención para módulos futuros (JSON propio y gamificación obligatoria): ver `CLAUDE.md`.

![Base Proyectos en vista de tablero](docs/capturas/bases.png)

*Una base con vista de tablero agrupada por estado. Cada tarjeta es una fila editable.*

## Código

Pestaña **Código**: proyectos al estilo GitHub, con carpetas, archivos, versiones y vista web.

**Proyectos y archivos**
- **Nuevo proyecto** (plantilla *Web básica*, *Vacío* o *Sin archivos*) o **Subir ZIP** para convertir una web comprimida en proyecto de un solo paso.
- **Árbol de carpetas y archivos**: crear, renombrar o mover (cambiando la ruta), eliminar y descargar. En el móvil el árbol y el editor se alternan a pantalla completa.
- **Editor** con números de línea, **colores por lenguaje** (highlight.js alojado en `public/vendor/highlightjs/`), sangría automática, cierre de paréntesis, llaves y comillas, `Tab` / `Mayús+Tab` para sangrar bloques y `Ctrl+S`. En el móvil hay una fila de símbolos (`{ } ( ) ; = …`). Autoguardado.
- **Vista previa** de HTML, Markdown, JSON (con validación) y SVG; las imágenes se muestran y los binarios se descargan.
- **Subir**: archivos sueltos, una **carpeta completa** o un **ZIP**. Al subir un ZIP eliges **descomprimirlo** dentro del proyecto (opcionalmente quitando la carpeta raíz) o **guardarlo tal cual**.
- **ZIP que ya está en el proyecto**: en su menu ⋯ aparece **Descomprimir aquí** (quitando la carpeta raíz si quieres). El ZIP original se conserva.
- **Exportar ZIP**: botón en la cabecera del proyecto (la web o el código completos) y, en cada versión, «Descargar ZIP». El botón ⤓ de la barra superior exporta el JSON de la sección.

**Versiones**
- **Guardar versión**: una foto de todo el proyecto con un mensaje. Hasta 50 por proyecto.
- **Ver** una versión (solo lectura), **Comparar** con el trabajo actual (archivos nuevos, eliminados y modificados, con diferencias línea a línea), **Restaurar** (antes se guarda solo una versión «Antes de restaurar…» si había cambios sin guardar), **Descargar ZIP** y **Eliminar**.
- Las versiones comparten el contenido idéntico, así que guardar muchas apenas ocupa más.

**Vista web aislada**
- Pestaña **Vista web**: abre el `index.html` (o la página que elijas) del trabajo actual o de cualquier versión, con su CSS, imágenes y fuentes relativos. La vista previa de un HTML dentro del editor funciona igual.
- **Por defecto no ejecuta JavaScript** y los enlaces no navegan: va en un marco con `sandbox` y con cabecera `Content-Security-Policy: sandbox` desde el servidor. Se sirve con un enlace firmado que caduca a la hora y no depende de tu sesión.
- **Interruptor «Permitir JavaScript»** (junto a la página y la versión, y también en la vista previa del editor). Está **apagado cada vez que abres un proyecto** y no se recuerda. Al activarlo, la web se ejecuta con `sandbox="allow-scripts"` y la cabecera `sandbox allow-scripts` **sin** `allow-same-origin`. El permiso va dentro del token firmado, así que no se puede forzar desde fuera. Con JavaScript activo el CSP permite scripts, estilos, imágenes, fuentes y conexiones del propio proyecto y de `https:` (CDN, Google Fonts, APIs públicas) y `eval`, para que funcionen las webs normales.

**Riesgos de activar JavaScript y cómo evitarlos**

Lo que protege (comprobado con una prueba que lee `document.cookie` y `parent.document`): el script corre con un **origen opaco**, distinto de `djl.com.es`. No puede leer tus cookies (además son `httpOnly` y `SameSite=strict`), ni tocar la página de la nube, ni llamar a la API con tu sesión, ni navegar fuera del marco, abrir ventanas o enviar formularios.

Lo que **sí puede hacer** una web con el interruptor activado:
- Cargar y enviar datos a cualquier sitio de internet por `https:` (rastreadores, anuncios, mineros de criptomonedas) y consumir CPU o memoria de tu navegador.
- Leer los demás archivos de **ese mismo proyecto** (con una petición a su propia URL firmada) y mandarlos fuera.
- Cargar scripts de terceros. Si un CDN o una librería está comprometida, se ejecuta su código.
- Mostrar contenido engañoso dentro del marco (por ejemplo, un formulario falso de inicio de sesión).

Cómo evitar problemas:
1. Actívalo solo con webs tuyas o de las que te fíes. Para un ZIP de origen dudoso, o código generado por IA que no has revisado, déjalo apagado.
2. No pongas secretos (claves de API, contraseñas) dentro de proyectos que vayas a previsualizar con JavaScript.
3. Nunca escribas en ellas tus contraseñas reales: aunque el marco no pueda leer tu sesión, una web falsa podría pedírtelas.
4. Si prefieres bloquear las conexiones salientes, cambia en `lib/codigo/vista.js` (`vistaRouter`) los orígenes `https:` del CSP con JavaScript por `'self'` y las webs solo cargarán lo que haya en el proyecto.
5. Si no quieres que exista esta opción, elimina `js` del token en `POST /:id/vista` y el interruptor en `public/js/codigo.js` (`interruptorJs`).

**Límites**

| Qué | Límite |
|---|---|
| Proyectos | 100 por usuario |
| Archivos por proyecto | 1000 |
| Tamaño por archivo | 10 MB |
| Tamaño por proyecto | 50 MB (cuenta el trabajo actual y todas las versiones, sin repetir contenido idéntico) |
| Subida (archivos o ZIP) | 50 MB por envío |
| Versiones por proyecto | 50 |
| Editor de texto | hasta 2 MB por archivo (más grande: solo descarga) |
| Profundidad / ruta | 12 niveles, 240 caracteres |

**Seguridad de las subidas**: se rechazan rutas con `..`, absolutas o con caracteres de control (*zip-slip*); los ZIP se validan por tamaño declarado y nunca se extraen más bytes de los declarados (protección contra ZIP bomba); se ignoran `__MACOSX`, `.DS_Store` y `Thumbs.db`; los archivos nunca se ejecutan en el servidor y se sirven con `nosniff` y CSP restrictiva.

**Datos (un JSON por proyecto)**: `<tu carpeta>/.kcc/codigo/<id>/proyecto.json` (metadatos, árbol y versiones) y `<id>/objetos/<sha256>` (contenido de cada archivo, por hash); los contadores de uso van en `stats.json`. Los **fragmentos de la versión anterior se convierten solos en proyectos de un archivo**. El botón ⤓ exporta los `proyecto.json`; el contenido de los archivos se descarga con **Descargar como ZIP**.

**Logros de Código**: 8 familias (*Taller de proyectos*, *Árbol frondoso*, *Historia del proyecto*, *Líneas con sentido*, *Políglota*, *Descompresor*, *Ojo en la vista previa*, *Copia y pega*), los especiales *Trío web*, *Maratón de código* y *Viaje en el tiempo*, el título *Artesano del código*, un reto semanal y la *Copa del Artesano*.

Nueva dependencia: `fflate` (descompresión de ZIP); tras actualizar hay que ejecutar `npm ci`.


### Vínculo con Prompts

Los prompts de tipo **código** (sección Prompts) y los proyectos de **Código** se pueden vincular en los dos sentidos: el prompt guarda qué proyecto contiene su resultado y el proyecto sabe de qué prompt viene.

- **Desde un prompt de código** (ficha → bloque *Resultado en Código*): **Ver** abre el proyecto, **Crear proyecto** genera uno nuevo con el prompt guardado en `prompt.md` y ya vinculado, **Vincular…** elige uno que ya tengas y la **×** quita el vínculo.
- **Desde un proyecto** (bloque *Prompts vinculados*, bajo el título): **Ver** abre el prompt, **Crear prompt** crea un prompt de tipo código vinculado, **Vincular…** elige uno existente y la **×** quita el vínculo.
- Un prompt admite hasta 20 proyectos y un proyecto hasta 20 prompts. Duplicar un prompt no copia sus vínculos.
- Cada lado guarda solo los ids del otro (`prompt.codigo` en `.kcc/prompts/`, `proyecto.prompts` en `.kcc/codigo/<id>/proyecto.json`) y `lib/transversal/vinculos.js` los mantiene a la vez. Si borras uno de los dos, el vínculo sobrante se ignora y se limpia solo la próxima vez que se consulta.
- API: `GET /api/vinculos/codigo/prompt/:id`, `GET /api/vinculos/codigo/proyecto/:id`, `GET /api/vinculos/codigo/prompts`, `POST /api/vinculos/codigo` y `/quitar` (`{promptId, proyectoId}`), `POST /api/vinculos/codigo/crear-proyecto` (`{promptId}`) y `/crear-prompt` (`{proyectoId}`).

![Lista de proyectos de código](docs/capturas/codigo.png)

*Lista de proyectos de código con archivos, versiones y vista web.*

## Exportar a texto, Markdown y PDF

Las secciones con contenido legible tienen en su menú ⋯ (o en el botón **Exportar** de Compra) tres entradas: **.txt**, **.md** y **PDF**.

| Sección | Qué se exporta |
|---|---|
| Notas | La nota o la carpeta entera (en .md baja el archivo o un ZIP; en .txt y PDF, todas las notas seguidas) |
| Prompts | Los seleccionados, una lista o todos (diálogo «Exportar», junto a JSON e instrucciones personalizadas) |
| Contactos | Los seleccionados o los que muestra el filtro; también una sola ficha |
| Calendario | Eventos y tareas del periodo que estás viendo, por días |
| Bases | La base como tabla (las opciones salen con su nombre) |
| Juegos | La colección por estado, en tablas |
| Compra | La pestaña activa: pendientes como lista de comprobación por categoría, comprados o productos |
| Código | Descripción, árbol de archivos y el código de los archivos de texto (tope de ~600 KB) |

Cada sección construye su documento en Markdown y `public/js/nucleo/docexport.js` (`K.doc`) lo entrega: el `.md` tal cual, el `.txt` sin marcas y el PDF.

**El PDF lo genera el servidor** (`POST /api/pdf`, `lib/pdf/index.js` + `lib/pdf/`, con `pdfkit` y las fuentes DejaVu de `lib/pdf/fuentes/`): A4 con títulos, listas y tareas, citas, avisos, código, tablas (con la cabecera repetida al cambiar de página), imágenes de tus notas, enlaces y numeración «n / total». Las tablas anchas salen en horizontal; los emojis de color que la fuente no tiene se omiten. Antes se imprimía desde un marco oculto del navegador, que en el móvil no guardaba nada. Tras actualizar hace falta `npm ci` (la actualización nocturna ya lo hace).

### Dónde se guarda lo que exportas

Toda exportación y descarga pasa por `public/js/nucleo/guardar.js` (`K.guardar`, `K.guardarUrl`, `K.guardarPeticion`) y **siempre pregunta**: en el PC, el cuadro «Guardar como» del sistema (Chrome, Edge, Opera); en iPhone, la hoja de compartir con «Guardar en Archivos»; en Android, el menú de compartir (Archivos, Drive…), porque el navegador no permite un «Guardar como». Firefox y Safari de escritorio usan la descarga normal. Los archivos muy grandes (más de 150 MB en móvil, 600 MB en PC) se descargan directamente para no llenar la memoria. Varios archivos seleccionados bajan en un solo ZIP.

Los CSV (Bases y Juegos) llevan «;» y BOM, y los números con coma decimal, para abrirse bien en Excel en español.

## Exportar JSON

- **Cada sección**: el botón ⤓ de la barra superior exporta los datos de la sección abierta (Notas, Prompts, Contactos, Calendario, Etiquetas, Compra, Juegos, Bases, Código, Logros, Portapapeles y Favoritos/álbumes). En **Cuenta → Mis datos (JSON)** están todas en una lista.
- **Código**: el JSON exporta el `proyecto.json` de cada proyecto (árbol y versiones, sin el contenido de los archivos). Para llevarte la web completa usa **Exportar ZIP** en la cabecera del proyecto.
- **Administración → Exportar todos los JSON**: un ZIP comprimido con los JSON de todos los usuarios (`usuarios/<nombre>/…`), los compartidos (`compartido/`), la lista de usuarios sin contraseñas y un `LEEME.json`. No incluye contraseñas, secretos, sesiones ni passkeys, ni los archivos subidos.
- API: `GET /api/export/:seccion` y `GET /api/admin/export-all` (solo administradores). Código en `lib/exportar/index.js`.

## Apariencia: tema y color de acento

En **Cuenta → Apariencia** eliges el tema y el color de acento. Se guardan en el dispositivo (`localStorage`) y se aplican antes de pintar la página, sin parpadeo.

- **Temas:** *Grafito* (por defecto: neutro y sobrio), *Océano* (oscuro con tono azulado), *Claro* (fondo claro para el día) y *Automático* (sigue el modo del sistema operativo).
- **Color de acento:** azul (por defecto), esmeralda, violeta, ámbar, coral y grafito. Afecta a botones principales, pestañas activas, enlaces y el halo de fondo.
- Todo sale de variables CSS en `:root` (`--bg`, `--surface*`, `--text`, `--muted`, `--faint`, `--line`, `--ink`, `--b1…b3`, `--accent-*`). Las superposiciones usan `color-mix(in srgb, var(--ink) N%, transparent)`, así se adaptan solas a claro y oscuro.
- Los visores a pantalla completa (lightbox, juegos y superposiciones sobre fotos) siguen siendo oscuros en todos los temas a propósito.


<table><tr><td align="center" width="50%"><img src="docs/capturas/apariencia.png" alt="Apariencia con tema Grafito"><br><sub>Cuenta → Apariencia con el tema Grafito y el acento azul.</sub></td><td align="center" width="50%"><img src="docs/capturas/archivos-claro.png" alt="Archivos con tema Claro"><br><sub>El mismo contenido con el tema Claro.</sub></td></tr></table>

## Tamaño del texto

En **Cuenta → Tamaño del texto** puedes aumentar o reducir las letras de toda la aplicación (del 85 % al 140 %, con botones A− / A+, deslizador y «Restablecer»). Se guarda en el dispositivo y se aplica antes de pintar la página. Funciona con un único factor (`--fs`) que multiplica todas las tipografías de `public/css/` y de `index.html`: en CSS nuevo escribe `font-size:calc(13px*var(--fs,1))` en lugar de `13px`. Los campos de texto no bajan de 16 px para que iOS no haga zoom al enfocarlos. El código está en `public/js/nucleo/textsize.js`.

## Pagos

Recordatorios de pagos: qué pagas, a qué compañía, cuánto, cada cuánto y cuándo toca (seguros del hogar, suscripciones, impuestos…).

- Datos en `<raíz>/.kcc/pagos/data.json`. Código en `lib/pagos/` (`modelo.js` forma y validación, `fechas.js`, `valores.js`, `resumen.js`, `index.js` rutas) y `public/js/pagos/`.
- **Marcar como pagado** anota el pago y pasa la fecha al siguiente periodo conservando el día de cobro (31 ene → 28 feb → 31 mar). Un pago único queda finalizado. **Deshacer** recupera el estado anterior.
- Cada pago guarda también el **banco** (o cuenta de cargo) con el que se paga; sale como etiqueta en la tarjeta, se busca y filtra pulsándolo.
- Compañía, banco y categoría usan los [valores reutilizables](#valores-reutilizables) (sin duplicados «Mapfre»/«MAPFRE»).
- El próximo vencimiento aparece en el calendario «Pagos» (un evento por pago).
- **Gráfico del gasto del año**: barras por mes con lo ya pagado (del historial) y lo que falta según los pagos activos (rayado), total del año, selector de año y desglose por categoría.
- **Documentos adjuntos** (la póliza, un recibo…): hasta 8 por pago, PDF o imagen (JPG, PNG, WebP) de hasta 15 MB. Se comprueba el contenido real del archivo, se sirven con `nosniff` y `sandbox`, viven en `.kcc/pagos/adjuntos/<pago>/` y al quitarlos o borrar el pago se apartan 30 días en `.kcc/borrados/pagos-adjuntos/`. Logros *Papeles en regla* y *Año redondo*, un reto y el título *Papeles en regla*. Código en `lib/pagos/adjuntos.js` y `public/js/pagos/{grafico,adjuntos}.js`.
- Borrar aparta el pago 30 días en `.kcc/borrados/pagos/`. Si otro dispositivo lo cambió antes, el guardado devuelve 409 y no lo pisa.
- Exportación: entra en el botón ⤓ y en el ZIP de administración. Logros: familias `pg_*`.

## Marcadores web

Favoritos con nombre, dirección, descripción, color y carpetas. El icono (favicon) se extrae solo.

- Datos en `<raíz>/.kcc/marcadores/data.json` (carpetas y marcadores) e iconos en `.kcc/marcadores/iconos/`. Código en `lib/marcadores/` (`modelo.js`, `favicon.js`, `red.js`, `resumen.js`, `index.js`) y `public/js/marcadores/`.
- Vistas: **tarjetas** (favicon y nombre) o **lista** con todos los campos y desplazamiento lateral.
- Iconos: se lee el HTML de la web, se prueban los iconos declarados y `/favicon.ico`; solo PNG, JPG, GIF, WebP e ICO reconocidos por su cabecera (nunca SVG). Con `sharp` se guardan a 64 × 64 WebP.
- **Seguridad (SSRF)**: el servidor nunca descarga de direcciones privadas, locales ni reservadas; resuelve el nombre y conecta a la dirección ya comprobada, revalida cada redirección y limita tamaño y tiempo. `KCC_ICONOS_LOCALES=1` lo relaja solo para las pruebas.
- Borrar una carpeta mueve sus marcadores a «Sin carpeta». Borrar un marcador lo aparta 30 días.

## Recordatorios

Sección propia (menú **Recordatorios**) con todos los recordatorios de la web. Se crean aquí o desde cualquier sección con el botón **Recordar**
(notas, contactos, archivos —clic derecho—, prompts y marcadores) y siempre se guardan en el mismo sitio, así que se ven todos juntos.

- Cada recordatorio tiene título, notas, fecha y hora (opcionales), aviso (a la hora, 10 min, 1 h, 1 día antes o sin aviso) y, si se quiere, un vínculo con el elemento desde el que se creó (pulsar el vínculo lo abre).
- **Calendario opcional:** «Añadir también al calendario» crea un evento que sigue al recordatorio (y si lo mueves en el calendario, el recordatorio cambia). Sin marcarlo, el recordatorio funciona igual de forma independiente.
- **Repetición:** diaria, semanal (eligiendo días), mensual (el mismo día del mes o «el primer lunes») o anual, cada N y con fecha final opcional. Al marcar «hecho» un recordatorio que se repite salta a la siguiente fecha (el 31 pasa a fin de mes sin descolocarse) y suma una vuelta; tras la fecha final se da por terminado.
- **Botones en el aviso:** si el aviso es de un solo recordatorio, la notificación trae «Hecho» y «Posponer 1 h» y actúa sin abrir la app (en iPhone no se muestran los botones: se abre la app).
- Se pueden marcar como hechos, posponer (10 min, 1 h, mañana, una semana), editar y eliminar (se guarda 30 días). El menú muestra cuántos están vencidos o para hoy.
- **Avisos en el navegador:** al crear el primer recordatorio con aviso, si el dispositivo no recibe avisos se ofrece activarlos y Chrome pide permiso. Llegan con la app cerrada por Web Push (Chrome, Edge, Opera, Brave, Firefox, Safari en Mac y iPhone/iPad con la web instalada, Android y Samsung Internet) y, con la app abierta, también como aviso dentro de la web. Se configuran en Cuenta → Avisos → Recordatorios.
- Los recordatorios que antes colgaban de notas y contactos como eventos del calendario se pasan solos a esta sección la primera vez que se abre.
- Datos en `<raíz>/.kcc/recordatorios/data.json`. Código en `lib/recordatorios/` (`modelo.js`, `repeticion.js`, `avisos.js`, `migracion.js`, `resumen.js`, `index.js`), `lib/push/fuentes/recordatorios.js` y `public/js/recordatorios/` (`datos`, `avisos`, `formulario`, `fila`, `lista`, `vinculado`, `index`). Pruebas en `tests/modulos/recordatorios.js`.

## Avisos push

Notificaciones en el móvil o el ordenador, también con la app cerrada. Se configuran en **Cuenta → Avisos**.

- **Qué avisa:** *Pagos* (los días de «Avisar» de cada pago, el mismo día y si ha vencido, hasta 7 días), *Calendario* (los recordatorios de cada evento o tarea; los de día completo a la hora que elijas) y *Contactos* (cumpleaños y otras fechas, el mismo día o con 1, 2, 3, 7, 14 o 30 días de antelación).
- **Cuándo:** cada sección tiene su interruptor y su hora; hay un interruptor general y un horario de silencio (por defecto 22:00-08:00; lo que cae dentro llega al terminar, y los del calendario hasta 12 h después).
- **Privacidad:** por defecto el aviso es genérico («Tienes un pago por vencer»). Con «Mostrar el detalle» incluye nombre e importe; ese texto pasa por los servidores de Google, Apple o Mozilla.
- **Dispositivos:** cada navegador se activa por separado (máximo 10); se pueden quitar y hay un aviso de prueba.
- **iPhone/iPad:** solo funciona con la web instalada («Añadir a pantalla de inicio», iOS 16.4 o posterior).
- **Carga del servidor:** un temporizador de un minuto que solo trabaja con usuarios con avisos activos; cada aviso es una petición HTTPS corta al servicio push del navegador. No mantiene conexiones abiertas.
- **Seguridad:** solo se envía a los servicios push de los navegadores (FCM, Mozilla, Apple, Windows); cualquier otra dirección se rechaza (SSRF). Las claves VAPID se generan solas en `vapid.json` (fuera de git, incluidas en la copia de seguridad; si se pierden hay que volver a activar los avisos). `PUSH_CONTACT` fija el contacto que se da a los servicios push.
- **Datos:** `<raíz>/.kcc/push/ajustes.json`, `suscripciones.json` y `enviados.json` (registro para no repetir). Código en `lib/push/` (`fuentes/` = qué avisa cada sección; para añadir otra, un archivo nuevo con `pendientes()`) y `public/js/push/`.
- **Logros:** familia «Siempre al tanto» (avisos recibidos) y el especial «Aviso a navegantes».

## Sonidos

Sonidos suaves de interfaz (avisos, logros, errores, abrir y cerrar), sintetizados con WebAudio: no hay archivos de audio. En Cuenta se elige el paquete, el volumen y el interruptor general. Se guarda por dispositivo (`localStorage`). Código en `public/js/sonidos/`.

## Foto de perfil

En Administración se sube, cambia o quita la foto de cada usuario. Antes de subirla se abre un recorte cuadrado (arrastrar, rueda, deslizador o pellizco; el círculo muestra cómo se verá). El servidor la guarda a 300 × 300 en WebP con calidad 75 (`sharp`); si el navegador no puede abrir el formato (HEIC), la recorta el servidor al centro. Datos en `<raíz>/.kcc/perfil/`; al quitarla se aparta 30 días. Código en `lib/perfil/`. Logro especial «Con cara y ojos».

## Contactos

Agenda personal al estilo de Google Contacts, en la pestaña **Contactos** (barra lateral en el
ordenador, barra inferior en el móvil).

- **Campos**: nombre, segundo nombre, apellidos, apodo, empresa, cargo y departamento; **varios**
  teléfonos, correos, direcciones, sitios web y fechas (cumpleaños, aniversario u otra, con o
  sin año), cada uno con su etiqueta (Móvil, Trabajo, Casa…); notas y favorito. Basta con un
  nombre, una empresa, un teléfono o un correo para guardar un contacto.
- **Lista**: agrupada por inicial, ordenable por nombre o apellido, con avatar de color, búsqueda
  instantánea (sin acentos; por nombre, empresa, correo, notas, dirección o dígitos del
  teléfono) y filtros por **Favoritos** y por **etiqueta**. Atajos: `/` para buscar, `n` para
  crear.
- **Ficha**: botones de llamar y escribir, enlace “Ver en el mapa” en las direcciones, copiar cada
  dato y menú con favorito, exportar y eliminar. Las webs solo se enlazan si empiezan por
  `http://` o `https://`.
- **Foto**: cada contacto puede llevar una foto. Se recorta y se reduce en el servidor a **300×300 en WebP** (el original no se guarda) y se muestra como avatar; sin foto salen las iniciales sobre un color. Se guarda en `<usuario>/.kcc/contact-photos/`. Las fotos que se suben en **Archivos** no se tocan: se guardan con su resolución original.
- **Etiquetas**: son las mismas de notas, prompts y calendario.
- **Importar y exportar vCard (`.vcf`)**: importa archivos de Google Contacts, iCloud y Android
  (vCard 3.0 y variantes habituales; las categorías pasan a etiquetas y las fotos incrustadas se reducen igual) sin duplicar los contactos
  que ya tienes —mismo nombre y algún teléfono o correo en común—. Exporta todos o uno solo, con la foto incluida.
- **Buscador global**: Ctrl+K encuentra contactos y ofrece “Nuevo contacto”.

API (`/api/contacts`, requiere sesión): `GET /`, `GET /search?q=`, `GET /export[?ids=a,b]`,
`POST /import` (cuerpo: texto del `.vcf`, hasta 8 MB), `GET|PUT|DELETE /:id/photo` (el `PUT` recibe la imagen tal cual, hasta 15 MB), `POST /`, `PUT /:id` y `DELETE /:id`.
Límite de `CONTACTS_LIMIT` contactos por usuario (10000 por defecto).


![Lista de contactos con filtros y detalle](docs/capturas/contactos.png)

*Contactos ordenados por letra, con teléfono y correo a la vista y filtros por etiqueta.*

## Visor con zoom

Las fotos de la galería y las imágenes de muestra de los prompts se abren en un visor a pantalla
completa con zoom: **rueda del ratón** o **pellizco con dos dedos** (de 1× a 8×), **doble toque o
doble clic** para acercar y alejar, y arrastre para moverte por la imagen ampliada. Con la imagen
sin ampliar, deslizar un dedo cambia de foto; en el teclado, `Esc` cierra, las flechas cambian de
imagen, `+` y `-` hacen zoom y `0` lo restablece. Está en `public/js/nucleo/zoom.js`.

## Móvil: desplazamiento y tamaños táctiles

**Deslizar para eliminar**: en pantallas táctiles, arrastra una fila hacia la izquierda más allá del umbral (se tiñe de rojo) y suéltala para eliminarla, con la misma confirmación y la misma copia de 30 días que el botón de siempre. Está en Pagos, Recordatorios, Marcadores web, Prompts (van a la papelera) y filas de Bases; no está donde borrar es definitivo (contactos, archivos con selección). El ratón no lo usa. Código en `public/js/nucleo/deslizar.js` (`K.deslizar(elemento, { alBorrar })`).

Las ventanas altas (como el detalle de un prompt) se desplazan con el dedo y llevan un botón de
cerrar fijo arriba. La barra inferior usa iconos de 26 px y botones de al menos 78×60 px, se
desliza hacia los lados y centra sola la pestaña activa; el resto de botones tiene una zona táctil
mínima de 44 px. La página no se puede ampliar con el pellizco (la interfaz ya se adapta a cada
pantalla) y los campos de texto usan 16 px para que iOS no haga zoom al enfocarlos; el zoom
sigue disponible dentro del visor de fotos.


<table><tr><td align="center" width="50%"><img src="docs/capturas/movil-archivos.png" alt="Archivos en móvil"><br><sub>Archivos en móvil: carpetas, filtros y miniaturas en cuadrícula.</sub></td><td align="center" width="50%"><img src="docs/capturas/movil-bases.png" alt="Bases en móvil"><br><sub>Bases en móvil: columnas que se desplazan en horizontal.</sub></td></tr></table>

## Notas (editor de bloques)

Editor estilo Notion sobre las mismas carpetas y el mismo autoguardado de siempre.

- **Bloques**: texto, títulos 1-3, listas con viñetas, numeradas y de tareas (anidables con
  Tab), citas, código, avisos de colores y separadores. Escribe **`/`** para insertar, o usa
  atajos de Markdown (`# `, `- `, `1. `, `[] `, `> `, tres comillas invertidas, `---`).
- **Bloques ricos** (también con **`/`**), cada uno con su sintaxis en el `.md`, legible a mano:
  - **Desplegable** (`:::toggle Título` … `:::`) y **Columnas** de 2 a 4 (`:::columns` … `:::col` … `:::`). Cada columna admite **bloques dentro**: párrafos, listas, listas numeradas, tareas e imágenes (botones bajo cada columna; Enter crea el siguiente elemento y Enter en uno vacío sale de la lista). En el `.md` son líneas normales separadas por una línea en blanco (`- uno`, `1. uno`, `- [ ] tarea`, `![](kcc:file/…)`), así que se leen a mano. Código en `public/js/notes/ricos-columnas.js`.
  - **Índice** automático (`::toc`): lista los títulos de la nota y se actualiza solo; pulsar uno lleva a él.
  - **Ecuación** LaTeX (`$$` … `$$`) con KaTeX, **Diagrama** Mermaid (un bloque de código ```` ```mermaid ````; la vista sale debajo). Ambas librerías están en `public/vendor/` y solo se cargan si la nota las usa.
  - **Incrustar** (`::embed <referencia> [pie]`): vídeo de YouTube (por `youtube-nocookie.com`, el único dominio externo que permite la política de seguridad para marcos), mapa con el Leaflet de la app (`geo:lat,lon,zoom`, sin salir de tu servidor) y PDF de tu nube.
  - **Base de datos** (`::base <id> [<vista>]`): una de tus bases dentro de la nota, de solo lectura, con **la vista que elijas** en el selector del bloque (tabla, tablero, galería, calendario o línea de tiempo, con los filtros, el orden y las columnas ocultas de esa vista) y botón «Abrir». Sin vista, la primera.
  - **Bloque sincronizado** (`::sync <id>`): el mismo texto en varias notas; al editarlo en una cambia en todas. El texto vive en `<raíz>/.kcc/sincronizados/data.json` (`lib/sincronizados/`, API `/api/sincronizados`), con aviso si otro dispositivo lo cambió, papelera de 30 días y «Desvincular» para dejarlo como texto normal. Entra en la exportación de Notas.
  - **Botón de plantilla** (`::boton nota:<id> Etiqueta` o `::boton fila:<base>:<plantilla> Etiqueta`): un botón dentro de la nota que crea una nota nueva desde una plantilla de nota o una fila nueva desde una plantilla de fila de una base, y la abre. Se inserta con `/` → *Botón*. Código en `public/js/notes/ricos-boton.js`; las plantillas de nota entran en la exportación de Notas y al borrarlas queda copia 30 días.
  - Logros de plantillas: *Molde*, *Producción en serie*, *Botonero* y *Moldes de nota*, un reto semanal y el título *Plantillero*.
  - Logros de anidado y vistas: *Muñecas rusas* y *Mirador*, y el título *Muñeca rusa*.
  - Logros: familias *Maquetador*, *Académico*, *Mundo en una nota*, *Doble vida* y *Fuente única*, el especial *Maestro de bloques*, un reto semanal, el título *Arquitecto de notas* y la copa del Cronista. Los bloques se cuentan al guardar la nota (`lib/notes/bloques.js`).
- **Formato en móvil y táctil**: al seleccionar texto aparece la barra de formato (botones de 44 px, debajo de la selección para no chocar con el menú nativo) con negrita, cursiva, tachado, código, resaltado, enlace, Título 1-3, viñetas y tareas. Sin selección, escribe `/` para insertar bloques.
- **Formato**: negrita, cursiva, tachado, resaltado, código y enlaces (barra flotante al
  seleccionar, o Ctrl+B / I / E / K). Arrastra el asa ⠿ para reordenar bloques.
- **Enlaces internos**: `/Enlazar un prompt` y `/Enlazar una nota` insertan un enlace que
  abre el prompt o la nota.
- **Tablas** (Tab y Enter recorren las celdas, botones para filas y columnas) e **imágenes**:
  súbelas, pégalas (Ctrl+V), arrástralas o elige una de tus archivos. Se guardan en la carpeta
  *Adjuntos de notas* de tu nube y la nota las referencia, así que no se duplican.
- **Menciones `@`**: escribe `@` y un nombre para enlazar notas, prompts o archivos. Cada nota
  muestra abajo **“Enlazada desde…”** (backlinks), y la ficha de un prompt enseña en qué notas
  se menciona.
- **Plantillas**: reunión, diario, proyecto, planificación semanal y apuntes de lectura, más las
  tuyas (menú ⋯ de una nota → *Guardar como plantilla*).
- **Exportar**: una nota a **Markdown** (si tiene imágenes, un ZIP con `Adjuntos/`), una carpeta a
  un ZIP con su estructura, o a **PDF** (se abre el diálogo de impresión del navegador →
  *Guardar como PDF*; una carpeta junta todas sus notas).
- **Propiedades**: icono (emoji), color, **fijar** arriba, etiquetas y **fecha en el
  calendario**.
- El contenido se guarda como **Markdown** en el mismo `.md`: las notas anteriores se abren
  tal cual y todo sigue siendo texto recuperable a mano.

Notas y carpetas anidadas sin límite de profundidad. Las notas eliminadas van a `.notes/trash/`
y se restauran con su rama entera; caducan a los mismos `TRASH_TTL_DAYS` que los archivos.
`NOTES_LIMIT` (5000) topa el número de elementos y `NOTE_MAX_CHARS` (500 000) el tamaño de una
nota. Las rutas de notas, prompts y calendario aceptan hasta 2 MB de cuerpo (30 MB la
importación de prompts), frente a los 100 kB del resto de la API.
Las imágenes se insertan con el botón **Insertar imagen** de la barra del editor (o escribiendo `/imagen`, pegando con Ctrl+V o
arrastrando). En el móvil la ventana ofrece **Fotos y archivos** (galería) y **Hacer foto**; en PC, **Subir imágenes**. Antes de subir,
la foto se optimiza en el propio dispositivo: JPEG/HEIC (iPhone) pasan a JPEG de 2560 px como máximo, PNG/WebP solo se reducen si son
enormes, y GIF, SVG o formatos que el navegador no lee (HEIC en Chrome) se suben tal cual. Código en `public/js/notes-imagenes/`
(`optimiza`, `subida`, `insertar`, `selector`, `boton`).
Al pulsar una imagen de una nota se abre en el visor de la app (`KZoom.lightbox`, con todas las
imágenes de la nota para pasar de una a otra; `public/js/notes/visor.js`), no en una pestaña nueva.


![Editor de notas con la lista a la izquierda](docs/capturas/notas.png)

*Lista de notas a la izquierda y editor a la derecha, con barra de formato y datos de la nota.*

## Huella y Face ID (passkeys)

Entra con **Face ID, Touch ID, la huella del móvil, Windows Hello** o una llave de seguridad, sin
escribir la contraseña. Funciona en iPhone/iPad (Safari y la app instalada, iOS 16+), Android
(Chrome, Edge, Samsung Internet…), Mac y Windows.

- **Activarlo**: *Cuenta → Huella y Face ID → Añadir este dispositivo* (hay que haber entrado antes
  con la contraseña). Cada dispositivo se puede renombrar o quitar. En la pantalla de inicio de
  sesión aparece el botón **“Entrar con huella o Face ID”**. La contraseña sigue funcionando.
- **Seguridad**: la biometría nunca sale del dispositivo; el servidor solo guarda una **clave
  pública** por dispositivo (`passkeys.json`). Se exige siempre verificación del usuario (huella,
  cara o PIN), por eso una passkey cuenta como contraseña + segundo factor y no se pide el código
  de verificación en dos pasos. Cada intento usa un reto de un solo uso (5 min), se comprueban el
  dominio y el origen, la firma, y un contador detecta claves clonadas.
- **Requisitos**: HTTPS (o `localhost`). Las passkeys quedan ligadas al **dominio**: si abres la
  nube en `cloud.ejemplo.es` y en `ejemplo.es/cloud` tendrás que registrar el dispositivo en cada
  dirección. Si la app está detrás de un proxy, Nginx debe enviar `Host` y `X-Forwarded-Proto`
  (ya van en la configuración de ejemplo); en casos raros se pueden fijar con `WEBAUTHN_RP_ID` y
  `WEBAUTHN_ORIGIN`.
- Las passkeys de iPhone y Android se sincronizan con iCloud o con tu cuenta de Google, así que un
  móvil nuevo suele traerlas ya, aunque conviene registrarlo igualmente.
- Los datos de acceso a la caja fuerte **no** se desbloquean con la huella: la caja usa su propia
  contraseña a propósito.

## Versiones de archivos de texto

Cada vez que guardas un archivo de texto desde el editor de la web (o lo sobrescribes por WebDAV)
se guarda antes una copia de lo que había. Menú del archivo → *Historial de versiones…*, o el botón
*Historial* mientras lo editas: lista de versiones, comparación línea a línea con la actual,
descarga y restauración. Restaurar guarda antes lo de ahora, así que siempre se puede deshacer.
Guardar sin cambios no crea versiones. Se conservan las últimas `VERSIONS_KEEP` (30) y se borran
las de más de `VERSIONS_DAYS` (180) días; no se versionan archivos de más de
`VERSIONS_MAX_BYTES` (5 MB). Si renombras o mueves el archivo, sus versiones lo siguen. Viven en
`<usuario>/.kcc/versions/`.

## Caja fuerte

Una sección con **contraseña propia**, distinta a la de la cuenta, para lo realmente privado.

- **Cifrado**: AES-256-GCM por bloques de 1 MiB. La clave sale de tu contraseña con scrypt
  (N=32768) y envuelve una clave de datos aleatoria; cambiar la contraseña solo vuelve a envolver
  esa clave, no recifra nada. Los **nombres** y la estructura de carpetas también están cifrados, y
  cada bloque lleva autenticación: si alguien altera o trunca un archivo en disco, se detecta y no
  se entregan datos falsos.
- **Clave en memoria**: el servidor solo tiene la clave mientras la caja está desbloqueada, ligada
  a tu sesión. Se descarta al bloquear, al cerrar sesión, al salir de la sección (opcional) y tras
  `VAULT_IDLE_MIN` (15) minutos sin usarla. Cinco contraseñas erróneas bloquean los intentos 5 min.
- **Uso**: subir (con barra de progreso y arrastrar y soltar), carpetas, vista previa de
  imágenes, PDF, texto, vídeo y audio (con rangos para saltar en el vídeo), descargar, renombrar,
  mover, **mover desde tus archivos** (se cifran y se borran los originales) y **sacar a tus
  archivos**. También desde el menú de cualquier archivo → *Mover a la caja fuerte…*.
- **Límites a propósito**: los archivos de la caja no aparecen en la búsqueda, ni en WebDAV, ni en
  enlaces compartidos, ni en copias de miniaturas en claro. Los SVG y HTML se descargan en vez de
  abrirse.
- **Si olvidas la contraseña, los datos no se pueden recuperar**, ni siquiera el administrador. La
  caja vive en `<usuario>/.vault/`: haz copia de esa carpeta junto con el resto de `DATA_DIR`.

## Compartir con usuarios

Menú de un archivo o carpeta → *Compartir con usuarios…*: eliges qué usuarios del servidor lo ven y
con qué permiso, **solo ver** o **puede editar**. Quien lo recibe lo encuentra en su raíz de
archivos, en **Compartido conmigo**.

- Con permiso de edición se puede subir, crear carpetas, renombrar, editar textos y borrar dentro
  (lo borrado va a la **papelera de su dueño**). Sobre la carpeta compartida entera no se puede
  borrar ni mover, solo dejar de verla.
- El servidor traduce cada ruta compartida al almacén de su dueño y **comprueba en cada petición**
  el permiso y que no se sale de la carpeta (`../` no funciona). Lo compartido contigo no se puede
  volver a compartir con un enlace público ni repartirse a terceros, y no aparece en WebDAV.
- Si el dueño renombra o mueve la carpeta, la compartición la sigue; si la borra o borras al
  usuario, desaparece. En **Cuenta → Compartir con usuarios** ves lo que compartes y lo que
  comparten contigo, y puedes cambiarlo o quitarlo.
- Los favoritos y los álbumes no admiten elementos de carpetas compartidas.

## Enlaces públicos cortos y código QR

Menú de un archivo, carpeta o álbum → *Compartir enlace*. La dirección es corta y sin carpetas intermedias: `https://tu-dominio/cloud/k3x9tq7mw2ab` (12 caracteres de letras y números al azar, con al menos una letra y un número; los enlaces antiguos `/s/<id>` siguen funcionando).

- **Caducidad configurable**: 1 hora, 1 día, 7, 30, 90 días, 1 año, **«Otro plazo…»** (días u horas) o **sin caducidad**. Desde *Administración → Enlaces* puedes cambiarla después (botón del reloj; `0` = sin caducidad) o revocar el enlace. Tope de 10 años.
- **Código QR**: botón *Código QR* al crear el enlace y en la lista de enlaces; se genera en el navegador (librería `qrcode-generator`, en `public/vendor/qrcode/`) y se **descarga como imagen PNG** (`qr-<id>.png`, 370 px con margen), o copias el enlace desde la misma ventana.
- **La contraseña no viaja en la URL**: quien recibe el enlace la manda una sola vez en una cabecera (`POST /api/public/share/<id>/acceso`) y recibe un token de 1 hora firmado con el hash de la contraseña; las descargas y miniaturas usan `?t=<token>`. Cambiar la contraseña del enlace invalida los tokens, y el límite de 10 fallos por hora sigue vigente.
- Los datos siguen en `uploadlinks.json`; `PUT /api/sharelinks/<id>/caducidad` cambia el plazo y `POST /api/sharelinks/<id>/qr` anota la descarga del QR (para los logros). La ruta `/<12 caracteres>` solo responde si existe ese enlace; si no, la app sigue como siempre. Funciona detrás de Nginx sin tocar nada, porque `/cloud/` ya va entero a la app.
- Logros *Escaneable* (QR descargados) y *Cuenta atrás* (enlaces con caducidad), un reto semanal y el título *Escaneable*. Código en `lib/enlaces/index.js`, `lib/enlaces/resumen.js` y `public/js/app/qr-enlace.js`.

## Zona Enlaces

Pestaña *Enlaces* (escritorio y móvil): todos tus enlaces públicos en un solo sitio, de tres tipos: **descarga** (`/cloud/<12>`, `/s/<id>`), **subida** (`/u/<id>`) y **prompts** (`/p/<id>`).

- **Qué se ve**: cuatro contadores (activos, caducados, con contraseña, descargas), buscador, filtros por tipo y por estado, y una tarjeta por enlace con destino, estado, caducidad, uso (descargas, archivos, visitas) y la dirección.
- **Acciones**: copiar, abrir, código QR, cambiar la caducidad (valores predefinidos u «Otro plazo…»), poner, cambiar o quitar la contraseña, dar un nombre y **revocar** (botón o deslizar la tarjeta). *Quitar caducados* revoca de golpe los que ya no sirven.
- **API**: `GET /api/uploadlinks` (lista), `PUT /api/links/<id>/caducidad`, `PUT /api/links/<id>/clave`, `PUT /api/links/<id>/etiqueta`, `DELETE /api/links/<id>` (y la ruta antigua `DELETE /api/uploadlinks/<id>`), `POST /api/links/limpiar-caducados`. Revocar dos veces el mismo enlace devuelve 404 y las revocaciones simultáneas no se pisan (se vuelve a leer la lista antes de guardar).
- **Nada se borra en el acto**: el enlace revocado se aparta 30 días en `.kcc/borrados/enlaces/`. El contador de revocados vive en `.kcc/enlaces/stats.json`.
- Logro *Puertas cerradas* (enlaces revocados), un reto semanal y el título *Portero*. Código en `lib/enlaces/gestion.js`, `public/js/enlaces/` (`datos.js`, `acciones.js`, `lista.js`, `index.js`) y `public/css/enlaces.css`.

## Búsqueda global e IA opcional

Pestaña *Buscar* (y *Ctrl K → Buscar «…» en todo*). Dos capas independientes: la primera funciona siempre y sin IA; la segunda solo existe si conectas un proveedor.

**1. Búsqueda sin IA** (`lib/busqueda/`)
- Un **índice BM25 en JavaScript puro**, en memoria, por usuario, sobre: notas, prompts, bases (una entrada por base y por fila), proyectos de código, contactos, calendario, pagos, recordatorios, marcadores, portapapeles, bloques sincronizados, **lista de la compra, juegos, enlaces, colecciones (favoritos y álbumes), logros y nivel, papelera** y **archivos** (los de texto por nombre y contenido: `.md`, `.txt`, `.csv`, `.json`, `.html`, código…, de hasta 256 KB; el resto —fotos, vídeos, PDF, Office— por nombre y carpeta; hasta 20.000 archivos). La caja fuerte **no** se indexa.
- Ignora acentos y mayúsculas, entiende plurales y algunos sufijos, completa el principio de la última palabra, perdona una errata y da más peso a las coincidencias en el título. Resultados con el fragmento y las coincidencias marcadas (siempre con nodos de texto, nunca HTML), contadores por módulo y filtro al pulsarlos. Al pulsar un resultado se abre donde vive.
- Se reconstruye al cambiar algo (los módulos avisan con `alCambiar`) y, como las notas no avisan, también pasados 10 s. Si un módulo está dañado, ese módulo se omite y el resto sigue funcionando; la búsqueda nunca crea archivos en tus datos.
- Datos propios: solo el historial reciente (`.kcc/busqueda/recientes.json`, 15 consultas, se borra con un botón) y un contador (`stats.json`). API: `GET /api/busqueda?q=&m=notas,pagos&n=`, `/fuentes`, `/recientes`, `POST /reindexar`.

**2. IA con tu propia clave** (`lib/ia/`)
- **Proveedores**: OpenRouter (con filtro de modelos gratuitos, `:free`), OpenCode Zen (modelos `-free`), OpenAI, Anthropic, Google Gemini, Groq, Mistral, DeepSeek, xAI, **Ollama** (modelo propio en tu máquina) y «Compatible con OpenAI» (LM Studio, vLLM, Together…). Los nombres de modelo no están fijos en el código: se piden al proveedor (*Ver modelos disponibles*) o se escriben a mano.
- **Qué hace**: *Preguntar* («¿en qué compañía tengo el seguro del coche?»): la búsqueda sin IA localiza los fragmentos, solo esos se envían al modelo y la respuesta cita sus fuentes con números clicables. Opcionalmente la IA propone sinónimos para encontrar más. *Resumir* una ficha desde un resultado.
- **Privacidad**: antes de la primera llamada hay que aceptar el envío de fragmentos (no se envía nada sin ese permiso; con Ollama no sale nada). Nunca se envía todo el contenido ni la caja fuerte. Los fragmentos viajan marcados como datos para que una nota que diga «ignora las instrucciones» no se obedezca.
- **Claves**: se guardan **cifradas** (AES-256-GCM, clave derivada de `JWT_SECRET`) en `.kcc/ia/config.json`, por usuario, y **no vuelven nunca al cliente** (solo «guardada» y los últimos 4 caracteres). Si cambias `JWT_SECRET` hay que pegarlas de nuevo. Se envían únicamente en la cabecera `Authorization` / `x-api-key` / `x-goog-api-key` del proveedor.
- **Seguridad de red**: los proveedores conocidos se llaman en su servidor fijo; una dirección escrita por el usuario (Ollama, compatible) se valida contra SSRF (resolución, IP pública, conexión a la IP comprobada) y las direcciones locales exigen `KCC_IA_PERMITE_LOCAL=1` en el servidor. Límite de 40 llamadas cada 10 min por usuario. Los errores del proveedor se muestran sin reflejar la clave.
- API: `GET /api/ia/config`, `PUT /api/ia/proveedores/<id>`, `DELETE /api/ia/proveedores/<id>/clave`, `PUT /api/ia/activo`, `PUT /api/ia/consentimiento`, `POST /api/ia/proveedores/<id>/modelos`, `/probar`, `/preguntar`, `/resumir`. Sin streaming por ahora (la respuesta llega entera).
- **Nota sobre OpenCode Zen**: su documentación indica que los modelos gratuitos pueden estar limitados a la propia herramienta OpenCode; si uno falla con tu clave, prueba uno de pago. Sin verificar contra una cuenta real.
- La configuración y el historial no entran en la exportación (las claves cifradas no se pueden usar fuera de este servidor y no son contenido tuyo).
- Logros del grupo *Saber*: *Buscador* (búsquedas), *Oráculo* (preguntas a la IA), *Resumidor*, *Coro de modelos* (proveedores distintos) y el especial *Cerebro conectado*; un reto semanal de búsquedas y otro de preguntas; títulos *Rastreador* y *Oráculo*; *Copa del Sabio*. Código en `lib/busqueda/`, `lib/ia/`, `public/js/buscar/` y `public/css/buscar.css`.

## Documentos

Pestaña **Documentos**: textos largos al estilo Google Docs, con editor enriquecido que funciona igual de bien en móvil y en escritorio.

- **Formato:** estilos (texto normal, títulos 1-3, cita), 8 fuentes, tamaño en píxeles, negrita, cursiva, subrayado, tachado, color de texto y resaltado, alineación (izquierda, centro, derecha, justificado), listas con viñetas, numeradas y **de tareas** (con casillas que se marcan tocando), sangría, enlaces, líneas horizontales, quitar formato, deshacer y rehacer. Atajos: Ctrl+B/I/U, Ctrl+K (enlace), Ctrl+S.
- **Columnas:** inserta bloques de 2, 3 o 4 columnas, cámbialas de número sin perder texto o quítalas dejando el contenido. En pantallas estrechas las columnas se apilan para escribir cómodamente. **Tablas:** insertar, añadir/quitar filas y columnas (Tab salta de celda).
- **Hoja:** A4, Carta o fluida. Plantillas: carta, acta de reunión, currículum (2 columnas), boletín (3 columnas) y lista de tareas.
- **Móvil:** la barra de formato se acopla encima del teclado, con botones grandes y una sola fila desplazable (los botones actúan al soltar, no al tocar, para que deslizar no dispare nada). Así el menú nativo de copiar/cortar/pegar, que sale junto a la selección, ya no tapa ni estorba al formateo. La misma solución se aplica a la barra de formato de las notas (`public/js/nucleo/kit-formato.js`).
- **Guardado:** automático (1,2 s tras dejar de escribir), con aviso si otro dispositivo cambió el documento (no se pisa). Si un guardado dejara el texto casi vacío se aparta una copia (**versiones anteriores**, últimas 5). Borrar manda a la **papelera** 30 días. Descargas en HTML (con su estilo), Markdown y texto.
- **Seguridad:** el HTML se sanea en el cliente al pegar y otra vez en el servidor al guardar con una lista blanca (sin scripts, `on*`, `javascript:`, iframes ni estilos con `url()`); los enlaces llevan `rel="noopener noreferrer"`.
- **Datos propios:** un JSON por documento en `.kcc/documentos/<id>.json` (más `salvavidas/` y `stats.json`). Entra en Buscar (búsqueda global) y en la exportación de datos. API: `GET/POST /api/documentos`, `GET/PUT/DELETE /:id`, `/:id/duplicar`, `/:id/export?format=html|md|txt`, `/:id/salvavidas`, `/:id/restaura`, `/papelera`.
- Logros del grupo *Documentos*: *Papelería*, *Pluma incansable* (palabras), *Editor de columnas*, *Tabulador*, *Imprenta*, *Con molde* y los especiales *Capítulo largo* y *Bien maquetado*; un reto semanal de palabras; título *Redactor*; *Copa del Redactor*. Código en `lib/documentos/` y `public/js/documentos/`.

## Importar desde otras apps

Pestaña **Importar**: trae notas y tablas desde Notion, Evernote, Google Docs, Apple Notes y CSV. Siempre en dos pasos: primero se **analiza** el archivo y se enseña lo que hay (notas, carpetas, adjuntos, avisos, tablas) y solo al confirmar se escribe; el análisis espera 20 minutos en memoria y se gasta al importar.

- **Notion:** el ZIP de «Markdown y CSV» (admite ZIP dentro de ZIP). Se quitan los ids de 32 caracteres de los nombres, `<aside>` pasa a cita, `<details>` a bloque desplegable, las tablas HTML a tablas y las bases de datos (CSV) pueden ir a base nueva, a una base existente o a contactos.
- **Evernote:** `.enex` (varias libretas en un ZIP). Texto enriquecido, tareas, tablas, etiquetas (como `#etiqueta`), fechas, enlace de origen e imágenes/archivos adjuntos. Las notas cifradas no se pueden leer y se avisa.
- **Google Docs:** `.docx` («Descargar → Microsoft Word»), HTML comprimido (con las clases de negrita/cursiva) o Markdown. Títulos, listas, tablas, enlaces e imágenes; un primer título de nivel 1 pasa a ser el nombre de la nota.
- **Apple Notes:** sin exportación oficial en bloque; acepta la carpeta que dejen Exporter, Obsidian Importer o similares (Markdown, HTML o texto, con subcarpetas) y archivos sueltos.
- **CSV con asignación de columnas:** detecta codificación (UTF-8/Windows-1252), separador (`, ; tab |`) y tipo de cada columna (número, fecha d/m/a o ISO, casilla, selección, enlace, correo, teléfono, texto). Se elige nombre, tipo o ignorar cada columna; destino **base nueva**, **base existente** (emparejando columnas) o **contactos** (con sugerencia automática para cabeceras de Google, Outlook y español; no duplica los que ya existen). Máximo 20.000 filas por CSV; lo que no se entiende como número o fecha queda vacío y se avisa.
- **Dónde cae:** las notas van dentro de una carpeta «Importado de X · fecha» (en la raíz o en la carpeta que elijas), con sus subcarpetas; los adjuntos a «Adjuntos de notas» con nombre único. Si algo falla a medias se borra lo escrito y el índice queda como estaba; si se superara el límite de notas, no se importa nada.
- **Rendimiento:** el análisis va en un hilo aparte (el servidor sigue respondiendo mientras tanto), como mucho 2 a la vez en todo el servidor.
- **Seguridad:** sin dependencias nuevas; el XML se lee sin entidades externas, los ZIP tienen tope de archivos y de bytes reales descomprimidos, las rutas con `..` o absolutas se descartan, solo se copian adjuntos de tipos permitidos (nunca svg, html ni js) y los `<script>`/`<style>` del HTML se eliminan.
- Datos propios: solo contadores en `.kcc/importar/stats.json`. API: `POST /api/importar/analizar` (multipart, hasta 100 MB) y `POST /api/importar/ejecutar`.
- Logros del grupo *Importar*: *Mudanza*, *Trasvase de notas*, *Tablas al día*, *Con sus imágenes*, *Sin fronteras* y el especial *Puerto de llegada* (los cinco orígenes); un reto semanal; título *Maestro de mudanzas*; *Copa del Mudancero*. Código en `lib/importar/` y `public/js/importar/`.

## Actualizaciones

### En el navegador y en el móvil
Cuando el servidor tiene una versión nueva, la app lo detecta sola (busca al volver a la pestaña, al
recuperar la conexión y cada 30 minutos) y muestra un aviso **“Hay una versión nueva · Actualizar”**,
sin tener que abrirla dos veces. El service worker sabe que hay novedad porque su caché lleva un
identificador de versión (`/api/version`) calculado a partir de los archivos de `public/`: cambia
solo al actualizar el código, no hay que subir ningún número a mano. En **Cuenta → Acerca de** se
ve la versión instalada y hay un botón para buscar actualizaciones.

### En el servidor
Actualizar a mano:

```bash
cd /var/www/tu-dominio/cloud
sudo -u filecloud git pull
npm ci --omit=dev              # como root: el usuario filecloud no tiene carpeta personal
chown -R filecloud:filecloud .
systemctl restart kookyecatcloud
```

O con el script, que además comprueba y **vuelve atrás si algo falla**:

```bash
sudo bash deploy/update.sh --check   # solo mira si hay algo nuevo
sudo bash deploy/update.sh           # actualiza
```

El script solo aplica avances en línea recta (`git merge --ff-only`); se niega si hay cambios
locales o la historia ha divergido; ejecuta `npm ci --omit=dev` solo si cambiaron las dependencias;
comprueba la sintaxis de todo el código **antes** de reiniciar; reinicia y espera a que
`/api/version` responda; y si algo falla en esos pasos, **restaura la versión anterior** y vuelve a
reiniciar. Cada resultado se escribe en el registro del sistema.

### Actualización automática cada noche (opcional)
```bash
sudo cp deploy/kookyecat-update.service deploy/kookyecat-update.timer /etc/systemd/system/
sudo nano /etc/systemd/system/kookyecat-update.service      # revisa la ruta de ExecStart
sudo systemctl daemon-reload
sudo systemctl enable --now kookyecat-update.timer
systemctl list-timers kookyecat-update.timer                # próxima ejecución (≈ 04:30)
journalctl -u kookyecat-update.service -n 30 --no-pager     # qué hizo la última vez
```

- Aplica **todo lo que haya en la rama `main` de tu repositorio**: actívalo solo si tú controlas
  lo que se sube. Para **pausarlo** sin desinstalar nada: `touch .no-autoupdate` en la carpeta de la
  app (bórralo para reanudar).
- **Aviso por correo** (necesita el comando `mail`): en el `.service`, descomenta la línea
  `Environment=NOTIFY_CMD=…` con tu dirección. Recibirás el resultado de cada actualización o de
  cada vuelta atrás. Con otro comando (Telegram, un webhook…) funciona igual: recibe el mensaje por
  la entrada estándar.
- Si no existe el repositorio remoto, no hay red o GitHub falla, el script lo anota y no toca nada.

## Papelera

`DELETE /api/files` ya no borra: renombra el elemento a `<carpeta del usuario>/.trash/<id>` y
apunta su origen en `.trash/index.json`, para poder restaurarlo en su sitio. Los elementos
caducan a los `TRASH_TTL_DAYS` días (30 por defecto) y se purgan al abrir la papelera.

Todo lo que empieza por punto es interno: no se lista, no se cuenta en las estadísticas y la
API rechaza cualquier ruta que lo contenga, así que a `.trash` solo se llega por sus endpoints.

Al restaurar (o al subir) nunca se sobrescribe: si el nombre ya está ocupado se añade `_1`, `_2`…

### Vaciado programado

Cada usuario elige en **Papelera** cuánto aguanta lo que borra: nunca, 7, 14, 30, 60, 90 o 180
días (por defecto `TRASH_TTL_DAYS`). El ajuste vale para las tres papeleras: archivos, notas y
prompts. Además de purgarse al abrirlas, el servidor las revisa **por su cuenta**, para todos los
usuarios, al arrancar y cada `TRASH_SWEEP_HOURS` horas (6 por defecto; `0` lo desactiva), así que lo
caducado desaparece aunque nadie entre. Al cambiar el ajuste se aplica en el acto. Se guarda en
`<usuario>/.kcc/prefs.json`.

## Borrado masivo

Archivos y Prompts ya permitían seleccionar varios elementos. **Contactos** y **Notas** tienen ahora el
botón **Seleccionar**: marcas los que quieras (o *Todos*) y pulsas **Eliminar**. Los contactos se borran
para siempre (`POST /api/contacts/bulk-delete`); las notas y carpetas van a la papelera de notas
(`POST /api/notes-bulk-delete`), y una carpeta se lleva todo lo que contiene.

## Recordatorios y tareas en notas y contactos

En cada nota (botón **Recordar** de sus propiedades) y en cada contacto (botón **Recordatorio**) se abre
una ventana con sus recordatorios y tareas. Puedes añadir tantos como quieras:

- **Recordatorio**: con fecha y hora y un aviso (a la hora, 10 min, 1 h o 1 día antes). Avisa como
  cualquier evento del calendario (notificación del navegador mientras la app está abierta).
- **Tarea**: con fecha o **sin fecha**, que se marca como hecha desde la propia ventana.

Son eventos normales del calendario con un campo `link` (`{ type: 'note' | 'contact', ref, title }`), así que
se ven en el calendario con el icono de la nota o del contacto, y al abrir uno hay un enlace para volver a
su origen. `GET /api/calendar/by-link?type=…&ref=…` los lista. Si renombras la nota o el contacto, el
título se actualiza en sus recordatorios; si borras el contacto, o vacías la nota de la papelera, se
borran con él. Una nota que solo está en la papelera conserva los suyos por si la restauras.

Es distinto de la **fecha de la nota** (arriba): esa es un único evento que representa a la nota;
los recordatorios vinculados son ilimitados e independientes.

## Portapapeles compartido y «Compartir» de Android

La pestaña **Portapapeles** es un buzón por usuario para pasar cosas entre dispositivos sin correos ni
chats: escribes o pegas un texto, o adjuntas (o arrastras, o pegas con Ctrl+V) archivos, y aparece al
instante en tus otros dispositivos con un botón de **Copiar** o **Descargar**. Una imagen se ve en miniatura
y **Guardar en Archivos** la copia tal cual (sin tocar su resolución) a la carpeta `Recibidos`.

- Es **temporal**: lo que no fijes caduca a las `CLIP_TTL_HOURS` horas (48). Fijar un elemento (📌) lo
  conserva. Se limpia también con el barrido en segundo plano.
- Topes: `CLIP_MAX_MB` por archivo (100), `CLIP_TOTAL_MB` por usuario (500), 10 archivos por envío y 200 000
  caracteres por texto. Los archivos se escriben a disco mientras se suben, nunca se cargan en memoria.
- Los cambios llegan por el mismo canal de avisos en directo (evento `clip`): con la pestaña cerrada
  sale un aviso, con ella abierta la lista se actualiza sola.
- Los datos viven en `<usuario>/.kcc/clip/` y cuentan en el almacenamiento (categoría *Portapapeles*).
- Si pasas archivos grandes por Nginx, `client_max_body_size` debe admitirlos.

**Android (Chrome)**: al instalar la app como PWA aparece en el menú **Compartir** de cualquier otra
aplicación. Lo que compartas (texto, enlaces, fotos, vídeos, PDF…) va directamente al portapapeles y se
abre la app en esa pestaña (`POST /share-target`). Si ya la tenías instalada, Android actualiza el
manifiesto por su cuenta en uno o dos días; para forzarlo, desinstálala e instálala de nuevo. También hay un
atajo al portapapeles al mantener pulsado el icono.

**iPhone**: Safari no permite que una web aparezca en «Compartir». Alternativa con la app **Atajos**: una
acción *Obtener contenido de URL* con método POST a `https://tu-dominio/cloud/api/clip/text` (cuerpo JSON
`{"text": "…"}`) o a `/api/clip/files` (formulario con el campo `files`), con la cabecera
`Authorization: Bearer <token>` — el token se crea en **Cuenta → Tokens de aplicación**.

## Actualización en directo

La lista de archivos se actualiza sola cuando cambia algo desde otro sitio: un archivo que llega
por un **enlace de subida**, un cambio desde otro dispositivo o desde un cliente **WebDAV**. No
hay consultas periódicas: cada pestaña mantiene **una** conexión abierta (Server-Sent Events,
`GET /api/events`) y el servidor solo avisa cuando hay algo nuevo. Varios cambios seguidos (una
subida de 50 fotos) llegan como un solo aviso, y la pestaña que hizo el cambio no lo recibe.

- La lista se refresca sin esqueleto y sin perder la selección. No se toca mientras estás
  buscando, seleccionando o subiendo archivos; se pone al día al volver a la pestaña.
- Si la conexión se corta (móvil en segundo plano), el navegador reconecta solo y refresca.
- Máximo `EVENTS_PER_USER` (8) conexiones por usuario; el servidor manda una señal de vida cada 25 s.
- **Nginx**: hay que dejar pasar esa ruta sin retenerla. Con la app en `/cloud/`:

```nginx
location = /cloud/api/events {
    proxy_pass http://127.0.0.1:4010;      # el puerto de tu PORT
    proxy_http_version 1.1;
    proxy_set_header Connection '';
    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 1h;
    gzip off;
}
```

  Va antes del `location` general de la app. Sin él, la app funciona igual, pero los avisos llegan
  tarde o no llegan.

## Copiar o mover entre secciones

Desde **Archivos** (menú ⋯ o selección múltiple) eliges **Copiar o mover a…** y el destino:

- **Archivos**: otra carpeta de tus archivos (también sirve para fotos, porque las fotos son archivos de tu nube).
- **Código**: un proyecto nuevo (con el nombre que quieras) o uno que ya tengas, opcionalmente dentro de una carpeta del proyecto. Una carpeta o un ZIP se convierte en proyecto.

Desde **Código** puedes enviar el proyecto entero, una versión o solo algunos archivos a **Archivos**, donde se crea una carpeta con el nombre del proyecto.

**Portapapeles, Notas y Contactos** también envían a **Archivos** o a **Código** (copiar o mover), desde su menú ⋯ o desde el botón de enviar de cada elemento:

- **Portapapeles**: un texto se guarda como `.txt`; un archivo o una imagen se envía tal cual.
- **Notas**: cada nota se envía como `.md` (una carpeta envía sus notas dentro de una carpeta). Las imágenes no se incluyen: queda una nota «imagen no incluida» en su lugar. Los enlaces internos (`kcc:`) se convierten en texto plano. Al mover, la nota se quita de Notas y se puede deshacer 1 minuto.
- **Contactos**: se envían como vCard (`.vcf`) con su foto. Al mover, los vínculos con el calendario no se restauran al deshacer.
- **Bases**: cada base se envía como CSV (separado por «;», abre bien en Excel).
- **Juegos**: los juegos elegidos van en un único `juegos.csv`. Al mover, sus vínculos con el calendario se quitan y no se restauran al deshacer.
- **Arrastrar y soltar (escritorio)**: arrastra archivos de **Archivos** a la pestaña **Código** y se abre el envío con un proyecto nuevo. La pestaña se resalta mientras pasas por encima.

- **Previsualización**: antes de enviar se ven los archivos, el tamaño y los avisos (por ejemplo, que las fechas y los favoritos no se conservan en Código).
- **Deshacer durante 1 minuto**: tras cada envío aparece un aviso con cuenta atrás y el botón **Deshacer**. Pasado ese minuto ya no se puede deshacer.
- **Historial**: en el menú ⋯ de Archivos y de un proyecto, **Historial de envíos** muestra los últimos 50 envíos, con su estado y el botón para deshacer si todavía se puede.
- **Límites**: como en Código, máximo 1000 archivos por envío y 50 MB por proyecto. No se envían carpetas compartidas: cópialas a tus archivos antes.
- **Mover desde Código**: solo el proyecto entero (sin versión ni selección). Lo demás se puede copiar.
- **Pendiente**: Código → Código todavía no.
- **Logro «Mudanzas»**: cada envío cuenta para la familia del mismo nombre.

## Guardar en la galería (iPhone y Android)

En el móvil, las imágenes de Archivos y Fotos tienen **Guardar en galería** (en el menú ⋯ y en el visor, con el icono de imagen). Abre la hoja de compartir del sistema, donde eliges **Guardar imagen** en iPhone o **Galería / Fotos** en Android, así la foto acaba en el carrete y no en la carpeta de descargas.

- Los HEIC del iPhone se convierten a JPG (con fecha y ubicación) antes de guardarlos.
- En PC no hay hoja de compartir con imágenes, así que **Guardar en galería** no aparece y se usa **Descargar**.
- En iPhone, si la hoja no se abre a la primera (el navegador exige un toque directo), la imagen queda preparada y el siguiente toque la abre.

## Descargar como ZIP

`GET /api/zip?p=ruta&p=otra` empaqueta al vuelo carpetas enteras o una selección, hasta
`ZIP_LIMIT` (200) elementos. Se transmite mientras se comprime, sin archivo temporal.

Los nombres con acentos viajan en `filename*=UTF-8''…` además del `filename` en ASCII, que es
lo que exige la norma para que todos los navegadores acierten.

## Enlaces de descarga

El inverso de los de subida: `https://tu-dominio.com/s/<token>` para mandarle un archivo o
una carpeta a alguien sin cuenta. Se crean desde el menú de cualquier elemento (clic derecho →
*Compartir enlace…*) eligiendo descripción, caducidad y **contraseña opcional**.

Un archivo suelto se descarga directamente. Una **carpeta** abre además una galería pública
navegable (`/s/<token>` → *Ver galería*): miniaturas, subcarpetas y un visor de fotos y vídeos,
todo sin sesión y sin salir nunca de la carpeta compartida. El botón *Descargar todo (ZIP)*
sigue disponible para quien prefiera bajárselo entero. La página pública muestra nombre, tamaño
y caducidad, y nada más: ni la ruta, ni el dueño, ni el resto de la nube. La contraseña se guarda
con bcrypt, nunca sale en las respuestas, y protege igual la galería que la descarga.

Comparten almacén con los de subida (`uploadlinks.json`) y se distinguen por el campo `kind`;
los creados antes de que existieran se tratan como `upload`.

## Enlaces de subida

Desde Administración se crea un enlace `https://tu-dominio.com/u/<token>` que permite a
cualquiera **dejar** archivos en una carpeta concreta, sin cuenta. Los enlaces viven en
`uploadlinks.json` y guardan dueño, carpeta destino, caducidad y contadores.

Lo que el endpoint público **no** permite: listar, descargar, ver la ruta de destino ni saber
quién es el dueño. Los topes se ajustan por entorno:

| Variable | Por defecto | Qué limita |
|---|---|---|
| `LINK_MAX_FILES` | 50 | archivos totales que admite un enlace |
| `LINK_MAX_BYTES` | 2 GB | tamaño total acumulado por enlace |
| `LINK_IP_HOURLY` | 200 | subidas por IP y hora en el endpoint público |

El rol del dueño se relee en cada subida, así que degradar o borrar a un usuario invalida
sus enlaces al instante.

## Renombrado en lote

Desde la selección múltiple (o el menú contextual sobre varios elementos), *Renombrar en
lote…* aplica un patrón a todos: `{n}` es el número de orden (con ceros a la izquierda) y
`{name}` el nombre original sin extensión. La extensión se conserva siempre, y si el nombre
resultante ya existe se le añade un sufijo automático, igual que al restaurar de la papelera.

## Descargar convertido

Un HEIC se puede descargar como `.jpg` (conversión con sharp) y un documento de Office
(`.docx`, `.pptx`, `.odt`…) como `.pdf` (con LibreOffice, reutilizando la misma caché que la
vista previa). Los botones solo aparecen cuando el servidor tiene la herramienta instalada:
`GET /api/download?path=...&as=jpg` y `&as=pdf`.

## Editar archivos de texto

El visor de archivos de texto y código incluye un lápiz para editarlos ahí mismo y guardar con
`PUT /api/text`. Vale para cualquier extensión de las que ya se previsualizan como texto (`.txt`,
`.md`, `.csv`, código…); Markdown y CSV se editan como texto plano, no en su vista renderizada.

## Favoritos y presentación

Cualquier archivo o carpeta se puede marcar como favorito desde su menú de opciones. La pestaña
**Colecciones → Favoritos** los reúne todos en un único sitio, sin importar en qué carpeta
estén. Dentro del visor, el botón de presentación (▶) pasa las fotos solas cada pocos segundos;
se detiene al navegar a mano o al cerrar. Se guardan en `.favorites.json`, dentro de la carpeta
de cada usuario.

## Álbumes

Colecciones con nombre que apuntan a fotos por ruta, sin moverlas ni duplicarlas: la misma foto
puede estar en varios álbumes a la vez. Se crean y se rellenan desde **Colecciones → Álbumes** o
añadiendo elementos con *Añadir a álbum…* desde cualquier menú de opciones. Viven en
`.albums/index.json` dentro de la carpeta de cada usuario.

## Analizador de espacio y duplicados

Dos herramientas nuevas en Administración:

- **Espacio por carpeta** — un vistazo carpeta a carpeta, con el tamaño de cada subcarpeta ya
  sumado recursivamente, para encontrar qué está llenando el disco sin adivinarlo por tipo.
  Tope de `DU_LIMIT` (200 000) archivos examinados por subcarpeta, para que un almacén enorme
  no agote los descriptores de archivo del sistema.
  En la raíz salen también los datos de la propia app (papelera, notas, prompts, contactos y sus
  fotos, versiones, caja fuerte, calendario y ajustes), y las estadísticas de Administración los
  suman al total «Ocupado» y a la barra por tipo, así que el espacio contado es todo lo que se
  guarda de cada usuario. La caché de miniaturas (`.thumbs`) es común a todos y no se cuenta.
- **Duplicados** — compara primero por tamaño y solo calcula el hash de lo que coincide, así que
  un almacén con miles de archivos se puede analizar sin tardar minutos. Cada grupo permite
  marcar todas las copias menos la más antigua y mandarlas a la papelera de una vez. Tope de
  `DUP_LIMIT` (20 000) archivos por escaneo.

## Sesiones, verificación en dos pasos y tokens de aplicación

Todo esto vive en la pestaña **Cuenta**, disponible para cualquier usuario, no solo para el
administrador:

- **Sesiones abiertas** — cada inicio de sesión queda registrado (`sessions.json`) con IP,
  navegador y última actividad, y se puede cerrar en remoto una a una o todas menos la actual.
  Los tokens JWT emitidos antes de esta función siguen funcionando: solo se revisan contra la
  lista de sesiones los que ya llevan el identificador nuevo.
- **Verificación en dos pasos (TOTP)** — un segundo factor de 6 dígitos compatible con Google
  Authenticator, Aegis o similar, implementado sin dependencias nuevas (HMAC-SHA1 + base32, RFC
  6238). Como aquí no hay lector de QR, la clave se añade a mano en la app de códigos.
- **Tokens de aplicación** — para montar WebDAV o usar scripts sin escribir la contraseña real
  de la cuenta. Se muestran una sola vez al crearlos y se revocan individualmente; WebDAV acepta
  tanto la contraseña de la cuenta como cualquiera de sus tokens.

## Bloqueo con PIN

Un bloqueo puramente del lado del cliente (Cuenta → Bloqueo con PIN): pide un PIN de 4 a 8
dígitos al reabrir la pestaña, al volver de segundo plano o tras 10 minutos de inactividad. El
hash del PIN (SHA-256) se guarda solo en `localStorage` de ese dispositivo y nunca llega al
servidor — no sustituye a la contraseña de la cuenta, es solo para que nadie cotillee si se deja
el móvil desbloqueado un momento.

## Registro de actividad

Cada acción relevante (subidas, borrados, movimientos, inicios de sesión, cambios de
contraseña, enlaces creados, verificación en dos pasos, tokens…) queda anotada en
`activity.log.jsonl`, una línea JSON por evento. Se ve en la pestaña **Cuenta**: cada usuario
ve solo las suyas, y el administrador ve las de todos desde esa misma tarjeta. El archivo se
recorta a `ACTIVITY_MAX` líneas y borra lo que tenga más de `ACTIVITY_DIAS` días. En Cuenta y Administración se ven las 20 últimas, con las acciones iguales seguidas agrupadas («Subió archivos ×12»).

## Cómo se guardan los archivos

- **admin** → ve y gestiona todo `DATA_DIR`.
- **usuarios normales** → aislados en `DATA_DIR/users/<username>/`, creado al vuelo.

## Variables de entorno

Se definen en `.env` (copia de [.env.example](.env.example)). Todas son opcionales salvo que se
indique; reinicia el servicio tras cambiarlas.

| Variable | Por defecto | Qué hace |
| --- | --- | --- |
| `PORT` | 4000 | Puerto de Node (Nginx hace de proxy delante) |
| `LISTEN_HOST` | 127.0.0.1 | Interfaz en la que escucha Node. Solo local por defecto (Nginx delante); con Docker o un proxy en otra máquina, `0.0.0.0` y el puerto cerrado en el cortafuegos |
| `DATA_DIR` | — | Dónde se guardan los archivos. Debe estar en `ReadWritePaths` de systemd |
| `BASE_PATH` | vacío | Subcarpeta (`/cloud`) si no va en la raíz del dominio |
| `JWT_SECRET` | auto | Secreto de las sesiones; si falta se crea `.jwt-secret` |
| `ADMIN_PASSWORD` | aleatoria | Contraseña del admin en el **primer** arranque |
| `INSECURE_COOKIES` | — | `1` solo en desarrollo con `http://localhost` |
| `COPIAS_DIR` | `/var/backups/kookyecatcloud` | Dónde se guarda la copia de seguridad (fuera de la web; debe ser escribible por el servicio). Ver «Copias de seguridad» |
| `MAX_UPLOAD_BYTES` | 5 GB | Tamaño máximo por archivo |
| `TRASH_TTL_DAYS` | 30 | Días en la papelera por defecto (cada usuario puede cambiarlo) |
| `TRASH_SWEEP_HOURS` | 6 | Cada cuántas horas se vacían las papeleras caducadas en segundo plano (0 = nunca) |
| `CLIP_MAX_MB` / `CLIP_TOTAL_MB` / `CLIP_TTL_HOURS` | 100 / 500 / 48 | Portapapeles: tope por archivo, tope por usuario y caducidad |
| `LINK_MAX_FILES` / `LINK_MAX_BYTES` / `LINK_IP_HOURLY` | 50 / 2 GB / 200 | Límites de los enlaces de subida |
| `NOTES_LIMIT` / `NOTE_MAX_CHARS` | 5000 / 500000 | Límites de notas |
| `CONTACTS_LIMIT` | 10000 | Contactos máximos por usuario |
| `DISPLAY_MAX` | 2200 | Lado mayor de la conversión HEIC |
| `TEXT_MAX` / `OFFICE_TIMEOUT` | 512 kB / 90000 ms | Visor de texto y conversión con LibreOffice |
| `ZIP_LIMIT` | 200 | Elementos máximos por ZIP |
| `SHEET_MAX_ROWS` / `SHEET_MAX_COLS` | 2000 / 60 | Visor de hojas de cálculo |
| `TILE_URL` / `TILE_ATTR` / `MAP_LIMIT` | OpenStreetMap / — / 5000 | Mapa de fotos |
| `PHOTOS_INDEX_LIMIT` | 50000 | Fotos que recorre la línea de tiempo y los álbumes inteligentes |
| `ACTIVITY_MAX` | 2000 | Líneas del registro de actividad |
| `ACTIVITY_DIAS` | 60 | Días que se conserva el registro; lo más antiguo se borra solo |
| `EVENTS_PER_USER` | 8 | Conexiones de avisos en directo por usuario |
| `DUP_LIMIT` / `DU_LIMIT` | 20000 / 200000 | Topes del buscador de duplicados y del analizador de espacio |
| `VERSIONS_KEEP` / `VERSIONS_DAYS` / `VERSIONS_MAX_BYTES` | 30 / 180 / 5 MB | Versiones de archivos de texto |
| `PUSH_CONTACT` | `mailto:no-reply@kookyecat.dev` | Contacto que se da a los servicios push de los navegadores (`mailto:` o `https://`); Apple lo exige válido |
| `APP_TZ` | `Europe/Madrid` | Zona horaria de las horas de los avisos y de «hoy» en Pagos |
| `KCC_IA_PERMITE_LOCAL` | — | `1` permite que la IA hable con direcciones locales (Ollama en el propio servidor). Sin él solo se aceptan direcciones públicas por https. |
| `KCC_PUSH_PRUEBAS` / `KCC_ICONOS_LOCALES` | — | **Solo para las pruebas automáticas** (avisos simulados / iconos de webs locales). No activar en producción |
| `VAULT_IDLE_MIN` | 15 | Minutos sin usar la caja fuerte hasta que se bloquea |
| `WEBAUTHN_RP_ID` / `WEBAUTHN_ORIGIN` | deducidos | Solo si el proxy no pasa bien `Host` / `X-Forwarded-Proto` |

## Seguridad

- **Sesiones**: JWT en cookie `HttpOnly`, `Secure` y `SameSite=Strict`, registradas en el servidor
  (se pueden cerrar en remoto). Límite de intentos de acceso por IP.
- **Acceso**: contraseña de 8 a 72 caracteres con bcrypt (comprobación asíncrona), nombres de usuario únicos sin distinguir mayúsculas, verificación en dos pasos (TOTP), passkeys (huella / Face ID)
  y tokens de aplicación para WebDAV y scripts.
- **Datos privados**: caja fuerte con AES-256-GCM, nombres cifrados y clave solo en memoria.
- **Aislamiento**: cada usuario ve solo su carpeta; las rutas se validan en cada petición y las
  carpetas internas (`.trash`, `.notes`, `.kcc`, `.vault`) no son accesibles por la API ni WebDAV.
- **Navegador**: Content-Security-Policy estricta (sin CDN; la única excepción son los tiles del
  mapa) con `form-action 'self'`, `Permissions-Policy` (micrófono, geolocalización, pagos, USB y Bluetooth apagados), `Cross-Origin-Opener-Policy: same-origin-allow-popups`, contenido de usuario mostrado en `sandbox` y Markdown renderizado sin HTML.
- **Expresiones regulares**: `npm run check` analiza todas las del servidor y del cliente con `recheck` y falla si alguna puede bloquear el servidor con un texto largo (ReDoS).
- **Errores y cabeceras**: los errores del sistema nunca muestran rutas del servidor; `Strict-Transport-Security` con HTTPS.
- **Salidas a Internet**: los iconos de los marcadores y los avisos push solo conectan con destinos permitidos (sin direcciones privadas ni locales: defensa SSRF).
- **Servicio**: systemd con `NoNewPrivileges`, `ProtectSystem=strict` y un usuario sin privilegios.

Si encuentras una vulnerabilidad, avísala por un
[issue](https://github.com/DavidJLlanes/KookyeCatCloud/issues) sin publicar datos sensibles.

## Copias de seguridad

En **Administración → Copia de seguridad** se crea una copia de todo lo que guarda la app: archivos y datos de cada
usuario (`DATA_DIR`), cuentas (`users.json`), secretos (`.jwt-secret`), comparticiones (`shares.json`), huellas
(`passkeys.json`), enlaces de suscripción del calendario (`ical-tokens.json`) y el `.env`. **No se cifra** y **no se
incluyen las miniaturas** (se regeneran solas). El código no entra: está en GitHub.

- **Histórico de dos semanas**: un archivo `kookyecatcloud-datos-AAAA-MM-DD.tar.gz` por día de Madrid en `COPIAS_DIR`
  (por defecto `/var/backups/kookyecatcloud/`). Se conservan los 14 días más recientes. Una nueva copia del mismo día
  sustituye solo la de ese día, después de verificarse. Desde Administración se puede descargar cualquiera de las disponibles
  o pulsar **Recuperar** para añadir los archivos y registros que falten. La recuperación no sobrescribe archivos ni
  registros actuales y no borra lo que no esté en la copia.
  El archivo anterior sin fecha se migra al día en que se creó.
- **Cuándo**: a mano con «Crear copia ahora», y cada día a las **3:00** (hora de Madrid). Si la de las 3:00 falla o no
  se hace, reintenta a las **4:00** y a las **5:00**. El programador vive dentro de la propia app: no hay cron ni
  servicios nuevos. Si la app estaba parada en esa franja, la copia se hace al arrancar.
- **Seguridad del proceso**: se escribe primero en un temporal, se verifica (se puede leer el archivo entero y todos
  los JSON) y solo entonces publica el archivo de ese día. Si algo falla, las copias buenas anteriores no se tocan. Antes de empezar
  se comprueba que haya espacio libre. Se ejecuta con prioridad baja de CPU y disco.
- **Avisos**: la tarjeta muestra la última copia correcta o el error de la última fallida, y avisa si la última correcta
  tiene más de 26 horas. Las copias a mano cuentan para el logro «Previsor».
- **Requisito de systemd**: `COPIAS_DIR` debe estar en `ReadWritePaths` de la unidad (ver «systemd» en el despliegue). Si no, el
  sistema la deja en solo lectura y la copia falla; la tarjeta lo indica con un aviso y el motivo queda en el diario
  (`journalctl -u kookyecatcloud | grep copias`).
- **Permisos**: la carpeta queda en `700` y el archivo en `600`. Contiene contraseñas cifradas, secretos y el `.env` **en
  claro**: no la pongas en ninguna ruta que sirva Nginx ni la compartas con nadie.

### Sustituir toda la instalación manualmente

El botón **Recuperar** de Administración fusiona los datos ausentes de la fecha elegida con los actuales. Si necesitas
volver por completo al estado anterior (incluidos los cambios de elementos que aún existen), usa este procedimiento
manual:

1. Para el servicio: `sudo systemctl stop kookyecatcloud`.
2. Elige la fecha en Administración o en `COPIAS_DIR` y extrae ese archivo en una carpeta temporal:
   `mkdir -p /root/restauracion && tar -xzf /var/backups/kookyecatcloud/kookyecatcloud-datos-AAAA-MM-DD.tar.gz -C /root/restauracion`.
   Dentro hay `datos/` (todo lo de `DATA_DIR`) y `app/` (`.env`, `users.json`, `.jwt-secret`, `passkeys.json`,
   `shares.json`, `ical-tokens.json`).
3. Aparta lo actual, no lo borres: `sudo mv /var/lib/kookyecatcloud /var/lib/kookyecatcloud.antes`, y después
   `sudo cp -a /root/restauracion/datos /var/lib/kookyecatcloud`.
4. Copia la configuración a la carpeta de la app (`/var/www/djl.com.es/cloud/` en este VPS):
   `sudo cp -a /root/restauracion/app/. /var/www/djl.com.es/cloud/`.
5. Devuelve los dueños y permisos: `sudo chown -R filecloud:filecloud /var/lib/kookyecatcloud /var/www/djl.com.es/cloud`
   y `sudo chmod 600 /var/www/djl.com.es/cloud/.env /var/www/djl.com.es/cloud/.jwt-secret`.
6. Arranca: `sudo systemctl start kookyecatcloud`. Comprueba que entras con tu usuario y que se ven tus archivos.
7. Cuando todo esté bien, borra `/var/lib/kookyecatcloud.antes` y `/root/restauracion`.

Las miniaturas se regeneran solas tras la restauración. Si no entras con las contraseñas de la copia, revisa que
`.jwt-secret` y `users.json` sean de la misma copia.

### Auditoría de errores

El informe de la auditoría de pérdida de datos (causas, arreglos y riesgos que quedan) está en [`docs/auditoria-errores.md`](docs/auditoria-errores.md). `npm run check` incluye `tests/auditoria.js`, que rechaza los patrones que ya hicieron perder datos.

### Recuperar algo borrado sin papelera

Bases, proyectos de Código, contactos, juegos y eventos no tienen papelera en la app, pero al borrarlos se apartan 30 días en `<datos>/.kcc/borrados/<sección>/` (`bases`, `codigo`, `contactos`, `juegos`, `calendario`), con la fecha (milisegundos) y el id en el nombre. Una base se recupera copiando su `.json` a `.kcc/bases/<id>.json`; un proyecto, moviendo su carpeta a `.kcc/codigo/<id>/`; contactos, juegos y eventos son JSON con la ficha (o la lista de fichas) para volver a crearlas o pegarlas en su archivo. Ajusta el dueño (`chown filecloud:filecloud`).

### Si una nota «desaparece»

Las notas guardan un `index.json` y un `.md` por nota en `<datos>/.notes/` (`users/<nombre>/.notes/` para el resto de usuarios). Las escrituras van en cola, son atómicas y dejan `index.json.bak`; un índice dañado se aparta como `.dañado-<fecha>` y se restaura el `.bak`; si el cuerpo de una nota se queda vacío de golpe, el texto anterior queda en `.notes/salvavidas/`. En Notas → Papelera, **Buscar notas perdidas** recupera en la carpeta «Notas recuperadas» cualquier `.md` que ya no figure en el índice. Para sacar una nota de una copia de seguridad, descarga la fecha elegida en Administración o usa el archivo correspondiente de `COPIAS_DIR`; extráelo en una carpeta temporal, busca el `.md` y cópialo a `.notes/` (después, «Buscar notas perdidas»).

Recomendación: descarga una copia a tu ordenador de vez en cuando con el botón «Descargar copia». Como todo vive en el
mismo servidor, esa es la única protección frente a la pérdida del propio VPS.

## Estructura del proyecto

Regla general: **una carpeta por dominio, un archivo por responsabilidad**. Las carpetas de `lib/` se llaman como su
ruta de la API (`lib/contacts/` ↔ `/api/contacts`) y sus clientes viven en la carpeta homónima de `public/js/`. Ningún
archivo suelto en `lib/` ni en `public/js/`: lo compartido va en `nucleo/`.

```text
server.js              Solo arranca, configura y monta los módulos (la lógica vive en lib/)
lib/                   Servidor
  nucleo/              Piezas comunes: store.js (JSON atómico con cola, .bak y papelera de borrados), rutas.js (rutas
                       seguras por usuario, anti path traversal y symlinks), errores.js, eventos.js (avisos en directo,
                       SSE), actividad.js (registro JSONL con poda), descomprime.js (ZIP con topes reales), html-tokens.js
  web/                 Cabeceras de seguridad (CSP, HSTS, Permissions-Policy), origen.js (freno CSRF por Sec-Fetch-Site), escucha.js (interfaz de red y permisos de la carpeta de datos),
                       plantillas con prefijo, versión instalada y service worker
  cuentas/             Inicio de sesión y 2FA, usuarios y contraseñas (index.js), sesiones.js (JWT con jti, cierre en
                       remoto), totp.js, limitador.js (intentos fallidos) y passkeys.js (WebAuthn, CBOR propio)
  webdav/              Servidor WebDAV (se monta antes del analizador de JSON)
  explorador/          Listar, crear carpetas, subir, buscar, borrar, mover y lotes
  archivos/            Descargas y ZIP, vista previa, miniaturas (imagenes.js: sharp y ffmpeg sin autodetección),
                       texto, albumes.js, fotos.js (EXIF y mapa), office.js, papelera.js, versiones.js y compartir.js
  analisis/            Reparto del espacio (por tipo y por módulo, con su número de elementos), carpetas y duplicados
  enlaces/             Enlaces públicos de descarga, subida y prompts (index.js), gestion.js y resumen.js
  notes/               Bloc de notas (index.js), extra.js (backlinks, plantillas, exportar) y bloques.js
  calendar/            Calendario: fechas, eventos, repetición, calendarios, importar, iCal, festivos.js, icalendar.js
  contacts/            Contactos (index.js) y vcard.js
  prompts/             Prompts de IA (base, listado, CRUD, imágenes, ComfyUI, metadatos.js, importar/exportar…)
  bases/ documentos/ codigo/ pagos/ marcadores/ recordatorios/ sincronizados/ vault/ perfil/ push/
  games/ shopping/ clip/ labels/ valores/ copias/ exportar/ importar/ busqueda/ ia/ pdf/
                       Un módulo por carpeta, con index.js (fábrica create<Módulo>) y archivos pequeños de una sola
                       responsabilidad (modelo, resumen, red, rutas…)
  game/                Gamificación: catálogos (niveles, logros, cosméticos, retos), motor y rutas
  transversal/         Lo que cruza módulos: iCal, búsqueda global (omni), transferir.js, vinculos.js, cableado
public/
  index.html           Página única: vistas, iconos SVG y los <link>/<script> en orden
  css/app/             Estilo base de la app en orden de carga: tokens (temas), base, archivos, visores, paneles, responsive
  css/<módulo>.css     Un archivo por módulo (modules.css: barra lateral y componentes; complementos.css va el último)
  js/nucleo/hoja.js    (dentro de nucleo/) hojas inferiores en móvil; splash.js cierra el splash de arranque
  js/inicio/           Inicio: resumen del día (datos.js lee, inicio.js pinta); no guarda datos propios
  js/premium/          Sensaciones y pulido: ajustes (vibración, sonidos), confeti, contadores, esqueletos de carga, brillo del cursor, gesto de volver, fondo ligero
  js/nucleo/           Kit común (K): kit, foco y teclado de diálogos, botón «atrás», barra de formato, IME, tamaño de
                       texto, tema inicial, zoom, deslizar, guardar, exportar a md/pdf, actualizaciones y Ctrl+K (omni)
  js/app/              Aplicación principal (Archivos, administración, cuenta, inicio): navegacion/ y visores/
  js/<módulo>/         Cliente de cada módulo, troceado en archivos que comparten un espacio K._<módulo>
  js/valores/          Valores reutilizables: clave.js (compartido con el servidor), campos.js y pantalla.js
  sw.js, manifest.json PWA (sw.js lleva la lista SHELL de lo que se guarda para usar sin conexión)
  vendor/              Librerías alojadas en local (Leaflet, highlight.js, KaTeX, mermaid, QR, iconos de logros)
  audio/               Música del Tetris (CC0) y créditos
tests/
  smoke.js             Pruebas de humo: arrancan la app en una copia temporal (npm test)
  modulos/             Una por módulo y por tema transversal (seguridad, autenticacion, subidas, cabeceras, redos…)
  ui/                  Pruebas de interfaz con Playwright (móvil y escritorio) y sus huellas de referencia
scripts/
  comprobar/           npm run check: sintaxis.js, persistencia.js (reglas de lib/nucleo/store.js) y regex.js (ReDoS)
  herramientas/        mueve.js y mueve-cliente.py (mover módulos reescribiendo requires, index.html y sw.js),
                       trocea-servidor.js y trocea-cliente.js (partir un archivo grande sin cambiar su comportamiento)
deploy/                update.sh y temporizador systemd de autoactualización
docs/                  Auditorías (auditoria-errores.md), copias de seguridad, hoja de ruta y capturas
.env.example           Todas las variables de configuración
```

Las convenciones para módulos nuevos (JSON propio por módulo y gamificación obligatoria) están en
`CLAUDE.md`.

`npm run check` revisa la sintaxis de todo el código del servidor, la persistencia, las expresiones regulares (ReDoS) y ESLint (servidor y cliente: un identificador sin definir en `public/js` falla la comprobación). No hay paso de build: lo que
ves en `public/` es lo que se sirve.

## Solución de problemas

| Síntoma | Causa y solución |
| --- | --- |
| `npm ci` falla con `EACCES` en el VPS | Ejecútalo como **root** (el usuario `filecloud` no tiene carpeta personal) y luego `chown -R filecloud:filecloud .` |
| El servicio arranca pero no guarda nada | `DATA_DIR` no está en `ReadWritePaths` de la unidad systemd |
| La copia de seguridad no se crea y la carpeta de copias está vacía | `COPIAS_DIR` no está en `ReadWritePaths` de la unidad systemd (la tarjeta de Administración muestra el aviso). Añádela y reinicia |
| `https://…/cloud/.env` devuelve algo distinto de 404 | El `location` de Nginx no es `^~ /cloud/` o hay otra regla que lo adelanta |
| Entras y te echa al instante en `http://` | Falta `INSECURE_COOKIES=1` (solo en desarrollo local) |
| No aparece “Huella y Face ID” | Hace falta HTTPS, haber entrado antes con contraseña y abrir **Cuenta → Huella y Face ID**; las passkeys son por dominio |
| El mapa muestra “Access blocked” | OpenStreetMap exige que las peticiones de tiles indiquen el origen. La app ya lo envía solo para esas imágenes (`referrerPolicy: 'origin'`); actualiza a la última versión, y si persiste, cambia de proveedor con `TILE_URL` |
| Los documentos Office no se previsualizan | Instala `libreoffice --no-install-recommends` |
| No hay miniaturas de vídeo | Instala `ffmpeg` |
| La app no se actualiza en el móvil | Pulsa **Cuenta → Acerca de → Buscar actualizaciones**; el aviso sale solo al volver a la app |
| Olvidé la contraseña de la caja fuerte | No se puede recuperar, por diseño |

## Licencia

[MIT](LICENSE) © David J. Llanes
