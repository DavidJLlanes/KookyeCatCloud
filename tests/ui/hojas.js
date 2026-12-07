// Hojas inferiores (móvil) y splash de arranque. Uso: UI_URL=http://localhost:4770 UI_PASS=... node tests/ui/hojas.js   (sobre una copia, nunca datos reales)
const { chromium } = require('playwright'); const B = process.env.UI_URL || 'http://localhost:4770'; const f = [];
(async () => {
  const br = await chromium.launch();
  for (const [nom, vp] of [['movil', { width: 390, height: 800 }], ['pc', { width: 1280, height: 800 }]]) {
    const ctx = await br.newContext({ viewport: vp, hasTouch: nom === 'movil' });
    await ctx.request.post(B + '/api/login', { data: { username: 'admin', password: process.env.UI_PASS || 'ui-test-pass-1' } });
    const page = await ctx.newPage(); page.on('pageerror', e => f.push(nom + ' pageerror ' + e.message));
    page.on('console', m => { if (m.type() === 'error') f.push(nom + ' console ' + m.text().slice(0, 90) + ' ' + m.location().url); });
    // splash: sale al abrir y se quita solo; al recargar en la misma sesión ya no sale
    await page.goto(B + '/'); await page.waitForTimeout(250);
    if (!(await page.evaluate(() => !!document.getElementById('splash')))) f.push(nom + ' no sale el splash');
    await page.waitForFunction(() => window.K && window.K.inicio); await page.waitForTimeout(2200);
    if (await page.evaluate(() => !!document.getElementById('splash'))) f.push(nom + ' el splash no se quita');
    await page.reload(); await page.waitForTimeout(300);
    if (await page.evaluate(() => !!document.getElementById('splash'))) f.push(nom + ' el splash vuelve a salir al recargar');
    await page.waitForFunction(() => window.K && window.K.inicio); await page.waitForTimeout(1200);

    // menú como hoja (móvil) o popover (escritorio)
    await page.evaluate(() => { const b = document.querySelector('#user-av') || document.body; K.menu(b, [{ label: 'Uno', onClick() { window.__uno = 1; } }, { label: 'Dos' }]); });
    await page.waitForTimeout(600);
    const m = await page.evaluate(() => { const c = document.querySelector('.k-pop'); if (!c) return null; const r = c.getBoundingClientRect(); return { sheet: c.classList.contains('k-sheet'), abajo: Math.round(innerHeight - r.bottom), ancho: Math.round(r.width), fondo: !!document.querySelector('.k-sheet-fondo') }; });
    if (!m) f.push(nom + ' no abre el menú');
    else if (nom === 'movil' && !(m.sheet && m.abajo <= 1 && m.ancho >= 388 && m.fondo)) f.push('movil menú no es hoja: ' + JSON.stringify(m));
    else if (nom === 'pc' && (m.sheet || m.fondo)) f.push('pc menú no debería ser hoja');
    if (nom === 'movil') {
      // arrastrar el asa hacia abajo cierra
      const cdp = await ctx.newCDPSession(page); const box = await page.locator('.k-pop .k-sheet-agarre').boundingBox();
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      const t = (type, yy) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: yy }] });
      await t('touchStart', y); for (const d of [20, 60, 110, 160]) await t('touchMove', y + d); await t('touchEnd', y + 160); await page.waitForTimeout(700);
      if (await page.evaluate(() => !!document.querySelector('.k-pop, .k-sheet-fondo'))) f.push('movil arrastrar el asa no cierra la hoja');
      // confirmación corta como hoja; un arrastre corto rebota y no cierra
      await page.evaluate(() => { window.__r = 'pendiente'; K.confirm('¿Seguro?').then(v => { window.__r = v; }); }); await page.waitForTimeout(600);
      const c = await page.evaluate(() => { const o = document.querySelector('.overlay.hoja .modal'); if (!o) return null; const r = o.getBoundingClientRect(); return { abajo: Math.round(innerHeight - r.bottom) }; });
      if (!c || c.abajo > 1) f.push('movil confirm no es hoja: ' + JSON.stringify(c));
      else {
        const b2 = await page.locator('.overlay.hoja .k-sheet-agarre').boundingBox(); const x2 = b2.x + b2.width / 2, y2 = b2.y + b2.height / 2;
        const t2 = (type, yy) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: x2, y: yy }] });
        await t2('touchStart', y2); await t2('touchMove', y2 + 30); await t2('touchEnd', y2 + 30); await page.waitForTimeout(700);
        if (!(await page.evaluate(() => !!document.querySelector('.overlay.hoja')))) f.push('movil un arrastre corto no debería cerrar');
        await t2('touchStart', y2); for (const d of [30, 80, 140, 200]) await t2('touchMove', y2 + d); await t2('touchEnd', y2 + 200); await page.waitForTimeout(800);
        const r = await page.evaluate(() => [window.__r, !!document.querySelector('.overlay.hoja')]);
        if (r[0] !== false || r[1]) f.push('movil arrastrar no cierra el confirm ni devuelve false: ' + JSON.stringify(r));
      }
      // menú de acciones de archivo: abajo
      await page.evaluate(() => { document.getElementById('action-modal').hidden = false; }); await page.waitForTimeout(600);
      const a = await page.evaluate(() => { const r = document.querySelector('#action-modal .modal').getBoundingClientRect(); return Math.round(innerHeight - r.bottom); });
      if (a > 1) f.push('movil #action-modal no está abajo: ' + a);
      await page.evaluate(() => { document.getElementById('action-modal').hidden = true; });
    } else {
      await page.evaluate(() => { K._popClose && K._popClose(); K.confirm('¿Seguro?'); }); await page.waitForTimeout(500);
      if (await page.evaluate(() => !!document.querySelector('.overlay.hoja'))) f.push('pc confirm no debería ser hoja');
    }
    await ctx.close();
  }
  await br.close();
  if (f.length) { console.log('FALLOS:\n' + f.join('\n')); process.exit(1); } console.log('hojas y splash ok');
})();
