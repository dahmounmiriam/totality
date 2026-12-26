// node tools/perf.mjs WxH   Plays the piece for real and reports frame times, then the cost of single frames.
import { browser } from './browser.mjs';
const [w, h] = (process.argv[2] || '1920x1080').split('x').map(Number);
const { br, url, close } = await browser();
const pg = await br.newPage(); await pg.setViewport({ width: w, height: h }); const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => /error|warn/i.test(m.type()) && errs.push(m.text()));
await pg.goto(url); await pg.waitForFunction('window.__tt&&window.__tt.ready===true', { timeout: 90000 });
const out = await pg.evaluate(async () => { const T = window.__tt, S = T.S, fr = []; let l = performance.now(); const t0 = S.tau; await new Promise(done => { const f = n => { fr.push(n - l); l = n; fr.length < 480 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); }); fr.shift(); const s = [...fr].sort((a, b) => a - b);
  const play = { median: s[s.length >> 1].toFixed(1), p95: s[s.length * .95 | 0].toFixed(1), worst: s.at(-1).toFixed(1), scale: S.scale, tauFrom: t0, tauTo: +S.tau.toFixed(3) };
  S.manual = true; const p = new Uint8Array(4), cost = {}; for (const [t, z] of [[-.6, 0], [0, 0], [0, .9]]) { S.tau = t; S.zoom = S.zoomTo = z; T.render(.016); T.gl.readPixels(0, 0, 1, 1, 6408, 5121, p); const a = performance.now(); for (let i = 0; i < 40; i++) { S.t += .016; T.render(.016); T.gl.readPixels(0, 0, 1, 1, 6408, 5121, p); } cost[t + ':' + z] = ((performance.now() - a) / 40).toFixed(2) + ' ms'; } const di = T.gl.getExtension('WEBGL_debug_renderer_info'); return { gpu: di && T.gl.getParameter(di.UNMASKED_RENDERER_WEBGL), ready: S.times.at(-1), play, cost, size: [T.gl.drawingBufferWidth, T.gl.drawingBufferHeight] }; });
console.log(JSON.stringify(out, null, 1), errs.length ? errs : 'no console errors'); await close();
