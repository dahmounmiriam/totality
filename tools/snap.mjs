// node tools/snap.mjs outPrefix [WxH] tau:zoom tau:zoom ...   Draws chosen moments with the real GPU, headless.
import { browser } from './browser.mjs';
const [out, size, ...shots] = process.argv.slice(2); const [w, h] = size.split('x').map(Number);
const { br, url, close } = await browser();
const pg = await br.newPage(); await pg.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 });
pg.on('pageerror', e => console.log('PAGEERROR', String(e.stack || e).slice(0, 2500))); pg.on('console', m => /error|warn/i.test(m.type()) && console.log(m.type(), m.text().slice(0, 2500)));
const t0 = Date.now(); await pg.goto(url); await pg.waitForFunction('window.__tt&&window.__tt.ready===true', { timeout: 90000 }).catch(() => console.log('never ready')); console.log('ready in', Date.now() - t0, 'ms', await pg.evaluate(() => (window.__tt?.S.times || []).join(' / ')));
await pg.addStyleTag({ content: '#view{transition:none!important}.words{transition:none!important}' });
for (const s of shots) { const [t, z = 0] = s.split(':').map(Number); const t1 = Date.now(); const err = await pg.evaluate((t, z) => { const e = window.__tt.at(t, z, 30); const p = new Uint8Array(4); window.__tt.gl.readPixels(0, 0, 1, 1, 6408, 5121, p); return e; }, t, z);
  await pg.evaluate(() => new Promise(r => { window.__tt.render(1 / 60); requestAnimationFrame(r); })); await pg.screenshot({ path: `${out}_${t}_${z}.jpg`, type: 'jpeg', quality: 88 }); console.log(s, 'glerr', err, Date.now() - t1, 'ms'); }
await close();
