// Serves the page and opens it in headless Chrome, for the scripts beside this one.
// Needs `npm i puppeteer-core` (or PUPPETEER_CORE = its entry file) and Chrome (or CHROME = its path).
import http from 'node:http'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const { default: puppeteer } = await import(process.env.PUPPETEER_CORE ? pathToFileURL(process.env.PUPPETEER_CORE).href : 'puppeteer-core');
const page = new URL('../index.html', import.meta.url);
export async function browser(...extra) {
  const srv = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html' }); fs.createReadStream(page).pipe(r); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const br = await puppeteer.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }), headless: 'new', args: ['--force_high_performance_gpu', '--ignore-gpu-blocklist', ...extra], protocolTimeout: 180000 });
  return { br, url: `http://127.0.0.1:${srv.address().port}/`, close: async () => { await br.close(); srv.close(); } };
}
