// Movimiento premium: transición entre secciones, fotogramas, salida de ventanas, ajuste «Animaciones», modo Desactivadas y pulsar.
// Uso: UI_URL=http://localhost:4733 UI_PASS=... node tests/ui/movimiento.js   (sobre una copia de la app, nunca sobre datos reales)
const { chromium } = require('playwright'); const B = process.env.UI_URL || 'http://localhost:4733'; const f = [];
(async () => {
  const br = await chromium.launch();
  for (const [nom, vp] of [['movil', { width: 390, height: 800 }], ['pc', { width: 1280, height: 800 }]]) {
    const ctx = await br.newContext({ viewport: vp, hasTouch: nom === 'movil' });
    await ctx.request.post(B + '/api/login', { data: { username: 'admin', password: process.env.UI_PASS || 'ui-test-pass-1' } });
    for (let i = 0; i < 8; i++) await ctx.request.post(B + '/api/shopping/products', { data: { name: 'Prod ' + i, category: 'Cat' } }).catch(() => {});
    const page = await ctx.newPage(); page.on('pageerror', e => f.push(nom + ' pageerror ' + e.message));
    await page.goto(B + '/'); await page.waitForFunction(() => window.K && window.KccMov && typeof switchTab === 'function'); await page.waitForTimeout(900);
    // 1) cambio de sección: aparece m-in y deja de estar al acabar
    await page.evaluate(() => switchTab('notes')); await page.waitForTimeout(150);
    const inicio = await page.evaluate(() => document.querySelector('#view-notes').classList.contains('m-in'));
    await page.waitForTimeout(1300);
    const fin = await page.evaluate(() => document.querySelector('#view-notes').classList.contains('m-in'));
    if (!inicio || fin) f.push(nom + ' m-in: inicio=' + inicio + ' fin=' + fin);
    // 2) fps durante varios cambios de sección
    const fps = await page.evaluate(async () => {
      const t = []; let last = performance.now(), run = true;
      (function tick(n) { t.push(n - last); last = n; if (run) requestAnimationFrame(tick); })(performance.now());
      for (const v of ['files', 'shopping', 'calendar', 'games', 'files']) { switchTab(v); await new Promise(r => setTimeout(r, 700)); }
      run = false; t.shift(); const s = [...t].sort((a, b) => a - b);
      return { n: t.length, media: +(t.reduce((a, b) => a + b, 0) / t.length).toFixed(1), p95: +s[Math.floor(s.length * .95)].toFixed(1), max: +s[s.length - 1].toFixed(1) };
    });
    console.log(nom, 'frames', JSON.stringify(fps));
    // 3) ventana: entra y sale con animación; cuenta aparece el ajuste
    await page.evaluate(() => switchTab('cuenta')); await page.waitForTimeout(1200);
    const botones = await page.locator('#mov-ctl button').allInnerTexts(); if (botones.length !== 3) f.push(nom + ' ajuste: ' + botones);
    await page.evaluate(() => { const m = K.modal({ title: 'Prueba', content: document.createTextNode('hola'), actions: [{ label: 'Cerrar' }] }); window.__m = m; });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `/tmp/modal-${nom}.png` });
    await page.evaluate(() => window.__m.close()); await page.waitForTimeout(80);
    const saliendo = await page.evaluate(() => !!document.querySelector('.overlay.saliendo')); await page.waitForTimeout(400);
    const quedan = await page.evaluate(() => document.querySelectorAll('.overlay:not([hidden])').length);
    if (!saliendo || quedan) f.push(nom + ' salida de ventana: saliendo=' + saliendo + ' quedan=' + quedan);
    // 4) ajuste «Desactivadas» y «Suaves»
    await page.locator('#mov-ctl button[data-mov="off"]').click();
    if (await page.evaluate(() => document.documentElement.dataset.mov) !== 'off') f.push(nom + ' no pasa a off');
    await page.evaluate(() => switchTab('files')); await page.waitForTimeout(100);
    if (await page.evaluate(() => document.querySelector('#view-files').classList.contains('m-in'))) f.push(nom + ' off aun anima');
    await page.evaluate(() => switchTab('cuenta')); await page.waitForTimeout(300);
    await page.locator('#mov-ctl button[data-mov="full"]').click();
    // 5) pulsar: el icono se hunde
    if (nom === 'movil') {
      await page.evaluate(() => switchTab('files')); await page.waitForTimeout(1200);
      const b = page.locator('.mobilenav button[data-view="buscar"]'); await b.scrollIntoViewIfNeeded();
      const caja = await b.boundingBox(); await page.mouse.move(caja.x + 20, caja.y + 20); await page.mouse.down(); await page.waitForTimeout(250);
      const esc = await b.evaluate(el => getComputedStyle(el).scale); await page.mouse.up();
      if (!(parseFloat(esc) < 1)) f.push('pulsar: scale=' + esc);
      await page.waitForTimeout(900);
      await page.evaluate(() => switchTab('files')); await page.waitForTimeout(300);
      await page.evaluate(() => switchTab('shopping')); await page.waitForTimeout(260);
      await page.screenshot({ path: '/tmp/nav-movil.png', clip: { x: 0, y: 720, width: 390, height: 80 } });
      const anim = await page.evaluate(() => getComputedStyle(document.querySelector('.mobilenav button.is-active svg')).animationName);
      console.log('animación del icono activo (shopping):', anim);
    }
    await ctx.close();
  }
  await br.close(); console.log(f.length ? f.join('\n') : 'mov ok');
})().catch(e => { console.error(e); process.exit(2); });
