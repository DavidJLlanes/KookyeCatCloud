'use strict';
// Tamaño de archivos (se ejecuta con `npm run check`): ningún archivo de código pasa de LIMITE líneas, para que la
// estructura nunca obligue a un refactor grande. Lo que ya lo superaba antes de existir esta regla va en EXCEPCIONES con
// su tope actual (no puede crecer) y la deuda a trocear. Entre AVISO y LIMITE solo se avisa: es hora de trocear.
const fs = require('fs');
const path = require('path');
const RAIZ = path.join(__dirname, '..', '..');
const LIMITE = 500, AVISO = 400;
const EXCEPCIONES = {
  'server.js': 700,                 // solo arranca y monta; si crece, la lógica sobra: va a lib/
  'lib/enlaces/index.js': 560,      // deuda: trocear en lib/enlaces/ (rutas, caducidad, subidas)
};
const RAICES = ['lib', 'public/js', 'public/css', 'scripts'];
const lista = (rel) => fs.readdirSync(path.join(RAIZ, rel), { withFileTypes: true }).flatMap(e => {
  const r = `${rel}/${e.name}`;
  if (e.isDirectory()) return e.name === 'vendor' || e.name === 'node_modules' ? [] : lista(r);
  return /\.(js|css)$/.test(e.name) ? [r] : [];
});
const errores = [], avisos = [];
for (const f of ['server.js', ...RAICES.flatMap(lista)]) {
  const n = fs.readFileSync(path.join(RAIZ, f), 'utf8').split('\n').length;
  const tope = EXCEPCIONES[f] || LIMITE;
  if (n > tope) errores.push(`${f}: ${n} líneas (máximo ${tope}). Trocéalo en una carpeta con archivos de una sola responsabilidad.`);
  else if (n > AVISO) avisos.push(`${f}: ${n} líneas (aviso desde ${AVISO}).`);
}
avisos.forEach(a => console.log('aviso tamaño: ' + a));
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log(`tamaño de archivos: ok (límite ${LIMITE} líneas)`);
