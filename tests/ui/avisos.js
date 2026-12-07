// Pila de avisos: apilado, pausa al mantener y cierre deslizando. Uso: UI_URL=http://localhost:4770 UI_PASS=... node tests/ui/avisos.js   (sobre una copia, nunca datos reales)
const { chromium } = require('playwright'); const B = process.env.UI_URL || 'http://localhost:4770'; const f = [];
(async () => {
  const br = await chromium.launch();
  for (const [nom, vp] of [['movil', { width: 390, height: 800 }], ['pc', { width: 1280, height: 800 }]]) {
    const ctx = await br.newContext({ viewport: vp, hasTouch: nom === 'movil' });
    await ctx.request.post(B + '/api/login', { data: { username: 'admin', password: process.env.UI_PASS || 'ui-test-pass-1' } });
    const page = await ctx.newPage(); page.on('pageerror', e => f.push(nom + ' pageerror ' + e.message));
    page.on('console', m => { if (m.type() === 'error') f.push(nom + ' console ' + m.text().slice(0, 90)); });
    await page.goto(B + '/'); await page.waitForFunction(() => window.K && window.K.inicio && window.KccPila); await page.waitForTimeout(2500);
    const n = () => page.evaluate(() => document.querySelectorAll('#toast-host .toast:not(.saliendo)').length);
    // apilado: tres avisos distintos conviven; uno repetido no se duplica
    await page.evaluate(() => { K.toast('Uno'); K.toast('Dos'); K.toast('Tres'); K.toast('Tres'); }); await page.waitForTimeout(500);
    if ((await n()) !== 3) f.push(nom + ' deberían verse 3 avisos y hay ' + await n());
    const pos = await page.evaluate(() => [...document.querySelectorAll('#toast-host .toast')].map(t => { const r = t.getBoundingClientRect(); return [t.textContent.trim(), Math.round(r.top), Math.round(r.width)]; }));
    if (!(pos[2][1] > pos[0][1])) f.push(nom + ' el más nuevo no queda delante/abajo: ' + JSON.stringify(pos));
    // pausa: con el cursor/dedo encima no caduca (más de 3 s)
    if (nom === 'pc') { const b = await page.locator('#toast-host .toast').last().boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); }
    else { const b = await page.locator('#toast-host .toast').last().boundingBox(); const cdp = await ctx.newCDPSession(page); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b.x + b.width / 2, y: b.y + b.height / 2 }] }); page.__cdp = cdp; }
    await page.waitForTimeout(4200);
    if ((await n()) !== 3) f.push(nom + ' la pausa no detiene el temporizador (quedan ' + await n() + ')');
    const abierta = await page.evaluate(() => document.getElementById('toast-host').classList.contains('abierta'));
    if (!abierta) f.push(nom + ' el montón no se abre al mantener');
    if (nom === 'movil') await page.__cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await page.mouse.move(5, 5);
    await page.waitForTimeout(4800);
    if ((await n()) !== 0) f.push(nom + ' al soltar no caducan (quedan ' + await n() + ')');
    // cerrar deslizando
    await page.evaluate(() => K.toast('Desliza')); await page.waitForTimeout(500);
    const b = await page.locator('#toast-host .toast').last().boundingBox(); const x = b.x + b.width / 2, y = b.y + b.height / 2;
    if (nom === 'pc') { await page.mouse.move(x, y); await page.mouse.down(); for (const d of [20, 60, 110, 160]) await page.mouse.move(x + d, y); await page.mouse.up(); }
    else { const cdp = await ctx.newCDPSession(page); const t = (type, xx) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: xx, y }] }); await t('touchStart', x); for (const d of [20, 60, 110, 160]) await t('touchMove', x + d); await t('touchEnd', x + 160); }
    await page.waitForTimeout(600);
    if ((await n()) !== 0) f.push(nom + ' deslizar no cierra el aviso');
    // botón Deshacer sigue funcionando
    await page.evaluate(() => { window.__d = 0; K.toastAccion('Borrado', 'Deshacer', async () => { window.__d = 1; }); }); await page.waitForTimeout(500);
    await page.locator('#toast-host .toast-btn').click(); await page.waitForTimeout(500);
    if (!(await page.evaluate(() => window.__d === 1))) f.push(nom + ' el botón Deshacer no responde');
    await page.screenshot({ path: '/tmp/avisos-' + nom + '.png' });
    await ctx.close();
  }
  await br.close();
  if (f.length) { console.log('FALLOS:\n' + f.join('\n')); process.exit(1); } console.log('avisos ok');
})();
