// Pack premium: esqueletos, contadores, confeti, ajustes de sensaciones, brillo, gesto de volver y fondo ligero.
// Uso: UI_URL=http://localhost:4770 UI_PASS=... node tests/ui/premium.js   (sobre una copia de la app, nunca sobre datos reales)
const { chromium } = require('playwright'); const B = process.env.UI_URL || 'http://localhost:4770'; const f = [];
(async () => {
  const br = await chromium.launch();
  for (const [nom, vp] of [['movil', { width: 390, height: 800 }], ['pc', { width: 1280, height: 800 }]]) {
    const ctx = await br.newContext({ viewport: vp, hasTouch: nom === 'movil' });
    await ctx.request.post(B + '/api/login', { data: { username: 'admin', password: process.env.UI_PASS || 'ui-test-pass-1' } });
    const page = await ctx.newPage(); page.on('pageerror', e => f.push(nom + ' pageerror ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/inexistentes/.test(m.location().url)) f.push(nom + ' console ' + m.text().slice(0, 80) + ' ' + m.location().url); });
    await page.goto(B + '/'); await page.waitForFunction(() => window.K && window.KccPrem && typeof switchTab === 'function'); await page.waitForTimeout(900);
    // 1) fondo ligero: sin desenfoque
    const blur = await page.evaluate(() => getComputedStyle(document.querySelector('.blob')).filter); if (blur !== 'none') f.push(nom + ' blob filter=' + blur);
    // 2) esqueleto: una petición lenta a una sección vacía lo enseña y luego lo quita
    await page.route('**/api/calendar/**', async r => { await new Promise(x => setTimeout(x, 900)); r.continue(); });
    await page.evaluate(() => { const v = document.querySelector('#view-calendar'); if (v) v.textContent = ''; switchTab('calendar'); fetch('/api/calendar/eventos-inexistentes').catch(() => {}); });
    await page.waitForTimeout(550);
    const esq = await page.evaluate(() => !!document.querySelector('.m-skel')); if (!esq) f.push(nom + ' no sale el esqueleto');
    await page.waitForTimeout(1200);
    const esq2 = await page.evaluate(() => !!document.querySelector('.m-skel')); if (esq2) f.push(nom + ' el esqueleto no se quita');
    await page.unroute('**/api/calendar/**');
    // 3) contador: sube desde 0 hasta el valor
    const cu = await page.evaluate(async () => {
      const d = document.createElement('div'); d.className = 'stat'; const n = document.createElement('div'); n.className = 'n'; d.appendChild(n); document.body.appendChild(d);
      n.textContent = '12.345 MB'; await new Promise(r => setTimeout(r, 120)); const medio = n.textContent; await new Promise(r => setTimeout(r, 1200)); const fin = n.textContent; d.remove(); return { medio, fin };
    });
    if (cu.fin !== '12.345 MB' || cu.medio === '12.345 MB') f.push(nom + ' contador ' + JSON.stringify(cu));
    // 4) confeti y limpieza
    await page.evaluate(() => KccPrem.celebra(true)); await page.waitForTimeout(300);
    const n = await page.evaluate(() => document.querySelectorAll('.m-confeti i').length); if (n < 20) f.push(nom + ' confeti ' + n);
    await page.waitForTimeout(2600); if (await page.evaluate(() => !!document.querySelector('.m-confeti'))) f.push(nom + ' confeti sin limpiar');
    // 5) ajustes de sensaciones en Cuenta (sonido apagado por defecto)
    await page.evaluate(() => switchTab('cuenta')); await page.waitForTimeout(900);
    const sw = await page.evaluate(() => [...document.querySelectorAll('#prem-ctl input')].map(i => i.checked));
    if (sw.length !== 2 || sw[0] !== false || sw[1] !== true) f.push(nom + ' ajustes ' + JSON.stringify(sw));
    // 6) brillo del cursor (solo escritorio)
    if (nom === 'pc') { await page.mouse.move(400, 300); await page.evaluate(() => switchTab('cuenta')); const c = page.locator('#view-cuenta .card').first(); const b = await c.boundingBox(); await page.mouse.move(b.x + 40, b.y + 30); await page.waitForTimeout(200); if (!(await c.evaluate(e => e.style.getPropertyValue('--mx')))) f.push('pc sin --mx'); }
    // 7) gesto de volver: abre un diálogo y lo cierra con un deslizamiento desde el borde
    if (nom === 'movil') {
      await page.evaluate(() => { window.__m = K.modal({ title: 'Prueba', content: document.createTextNode('hola'), actions: [{ label: 'Cerrar' }] }); }); await page.waitForTimeout(500);
      const cdp = await ctx.newCDPSession(page);
      const t = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 400 }] });
      await t('touchStart', 6); for (const x of [20, 50, 90, 130]) await t('touchMove', x); await t('touchEnd', 130); await page.waitForTimeout(600);
      if (await page.evaluate(() => !!document.querySelector('.overlay:not([hidden]):not(.saliendo)'))) f.push('movil gesto de volver no cierra el diálogo');
    }
    await ctx.close();
  }
  await br.close();
  if (f.length) { console.log('FALLOS:\n' + f.join('\n')); process.exit(1); } console.log('premium ok');
})();
