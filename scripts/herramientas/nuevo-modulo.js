#!/usr/bin/env node
'use strict';
// Crea el esqueleto de un módulo con la estructura que exige CLAUDE.md, para no tener que reorganizar después:
//   node scripts/herramientas/nuevo-modulo.js <modulo> "<Nombre visible>"
// Genera lib/<m>/ (fábrica + modelo + resumen), public/js/<m>/ y public/css/<m>.css y tests/modulos/<m>.js,
// y imprime los pasos que quedan por hacer a mano (montaje, gamificación, exportación, index.html, sw.js, README).
const fs = require('fs');
const path = require('path');
const [m, nombre] = process.argv.slice(2);
if (!m || !/^[a-z][a-z0-9]{2,20}$/.test(m)) { console.error('Uso: nuevo-modulo.js <modulo en minúsculas> "<Nombre>"'); process.exit(1); }
const N = nombre || m, F = m.charAt(0).toUpperCase() + m.slice(1), R = path.join(__dirname, '..', '..');
const escribe = (rel, txt) => { const p = path.join(R, rel); if (fs.existsSync(p)) throw new Error('Ya existe ' + rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, txt); console.log('creado ' + rel); };

escribe(`lib/${m}/modelo.js`, `'use strict';
// ${N}: forma de un elemento y su validación. Sin Express ni disco: solo datos.
const { newId, HttpError, cleanStr } = require('../nucleo/store');
const nuevo = (b) => ({ id: newId(), titulo: cleanStr(b && b.titulo, 200) || (() => { throw new HttpError(400, 'Falta el título'); })(), creado: Date.now() });
module.exports = { nuevo };
`);
escribe(`lib/${m}/resumen.js`, `'use strict';
// Contadores de gamificación de ${N} (prefijo ${m}_). Se añaden a modulosConLogros en server.js.
module.exports = (elementos) => ({ ${m}_total: elementos.length });
`);
escribe(`lib/${m}/index.js`, `'use strict';
// ${N}: fábrica del módulo. Datos en <userRoot>/.kcc/${m}/ (un JSON por módulo) vía lib/nucleo/store.js.
const path = require('path');
const store = require('../nucleo/store');
const modelo = require('./modelo');
const resumenDe = require('./resumen');

function create${F}({ express, userRoot, sendError, registrarActividad, alCambiar }) {
  const router = express.Router();
  const archivo = (user) => path.join(userRoot(user), '.kcc', '${m}', '${m}.json');
  const lee = async (user) => (await store.readJson(archivo(user), { items: [] }));

  router.get('/', async (req, res) => { try { res.json(await lee(req.user)); } catch (e) { sendError(res, e); } });
  router.post('/', express.json(), async (req, res) => {
    try {
      let creado;
      await store.updateJson(archivo(req.user), { items: [] }, (d) => { creado = modelo.nuevo(req.body); d.items.unshift(creado); return d; });
      registrarActividad(req, '${m}_creado', { id: creado.id }); alCambiar(req.user);
      res.json(creado);
    } catch (e) { sendError(res, e); }
  });

  return { router, core: { resumen: async (user) => resumenDe((await lee(user)).items) } };
}
module.exports = { create${F} };
`);
escribe(`public/js/${m}/${m}.js`, `'use strict';
/* ${N}: vista del cliente. Registra la sección con K.registerView; guarda con K.post y avisa a K.game.load() (con debounce). */
(function () {
  const pinta = async () => { const v = document.getElementById('view-${m}'); if (!v) return; v.textContent = ''; v.appendChild(el('h2', null, '${N}')); };
  K.registerView('${m}', { open: pinta, close() {} });
})();
`);
escribe(`public/css/${m}.css`, `/* ${N}. Tamaños de letra: calc(Npx*var(--fs,1)); campos: max(16px,calc(16px*var(--fs,1))). */\n#view-${m}{padding-top:22px;}\n`);
escribe(`tests/modulos/${m}.js`, `'use strict';
// ${N}: humo de lectura dañada, escritura concurrente y valor vacío (obligatorio para todo módulo, ver CLAUDE.md).
module.exports = async ({ req, prueba, igual, cierto }) => {
  await prueba('${m}: crea y lista un elemento', async () => {
    const r = await req('POST', '/api/${m}', { titulo: 'Prueba' });
    igual(r.s, 200); cierto(r.j.id, 'devuelve el id');
    const l = await req('GET', '/api/${m}');
    cierto(l.j.items.length >= 1, 'lo lista');
  });
  // TODO: lectura dañada (un JSON corrupto no equivale a vacío), escritura concurrente y valor vacío
};
`);
console.log(`
Pasos que quedan (CLAUDE.md, «Cada módulo nuevo»):
 1. server.js: montar create${F} con auth y añadir '${m}' a modulosConLogros.
 2. lib/game/: FAMILIAS, ESPECIALES, RETOS, COSMETICOS, metricas() y vista().recuentos; public/js/game/game.js y public/css/game.css.
 3. index.html: pestaña de escritorio y móvil, <main id="view-${m}">, símbolo i-${m}, <link> y <script>; public/sw.js (SHELL); omni.js.
 4. lib/exportar/index.js (SECCIONES) y public/js/exportar/exportar.js; lib/valores si hay campos repetibles.
 5. README.md (sección y «Estructura del proyecto»), pendiente.md y tests/ui con Playwright (390 px y escritorio).`);
