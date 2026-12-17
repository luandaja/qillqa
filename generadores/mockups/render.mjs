// Renderiza las escenas de producto (polo, gorro, tomatodo, auto) con Chrome sin ventana y la GPU.
//   node generadores/mockups/render.mjs <escena> [--ancho 1400] [--muestras 400] [--vista ruta.png]
// Cada escena es `escenas/<escena>.html` y define `window.escena` (ver README.md). Sale a:
//   public/mockups/<escena>/<capa>.webp (las que liste `escena.capas`)   y   src/lib/mockups/escenas/<escena>.json
// --vista: además guarda una prueba compuesta (color y cuadrícula de muestra) y no toca nada más.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, normalize, resolve } from 'node:path';

const here = import.meta.dirname, root = resolve(here, '../..');
const args = process.argv.slice(2), id = args[0];
const flag = (k, def) => { const i = args.indexOf(`--${k}`); return i < 0 ? def : args[i + 1]; };
if (!/^[a-z0-9-]+$/.test(id ?? '')) { console.error('uso: node render.mjs <escena> [--ancho N] [--muestras N] [--vista x.png]'); process.exit(1); }
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const MIME = { html: 'text/html', js: 'text/javascript', glsl: 'text/plain', json: 'application/json', jpg: 'image/jpeg' };

const server = createServer((req, res) => {
  const file = join(here, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  try {
    if (!file.startsWith(here)) throw new Error('fuera');
    res.setHeader('content-type', `${MIME[file.split('.').pop()] ?? 'application/octet-stream'}; charset=utf-8`);
    res.end(readFileSync(file));
  } catch { res.statusCode = 404; res.end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const origin = `http://127.0.0.1:${server.address().port}`;

const profile = mkdtempSync(join(tmpdir(), 'qillqa-render-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--use-angle=metal', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const close = () => { chrome.kill(); server.close(); try { rmSync(profile, { recursive: true, force: true }); } catch {} };
process.on('exit', close);

const wsUrl = await new Promise((ok, no) => {
  let log = '';
  chrome.stderr.on('data', (b) => { log += b; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  chrome.on('exit', () => no(new Error(log)));
});
const list = await (await fetch(`http://${new URL(wsUrl).host}/json/list`)).json();
const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((ok) => ws.addEventListener('open', ok));
let seq = 0;
const waiting = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.method === 'Runtime.consoleAPICalled') console.log('·', ...m.params.args.map((a) => a.value ?? a.description));
  if (m.method === 'Runtime.exceptionThrown') console.error('✗', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
  waiting.get(m.id)?.(m);
  waiting.delete(m.id);
});
const send = (method, params = {}) => new Promise((ok, no) => {
  const n = ++seq;
  waiting.set(n, (m) => (m.error ? no(new Error(m.error.message)) : ok(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const run = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result.value;
};
const save = (file, dataUrl) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, Buffer.from(dataUrl.split(',')[1], 'base64')); };

await send('Runtime.enable');
await send('Page.enable');
const loaded = new Promise((ok) => ws.addEventListener('message', (e) => JSON.parse(e.data).method === 'Page.loadEventFired' && ok()));
await send('Page.navigate', { url: `${origin}/escenas/${id}.html` });
await loaded;
const opts = JSON.stringify({ ancho: Number(flag('ancho', 1400)), muestras: Number(flag('muestras', 400)) });
console.time(id);
const meta = await run(`(async () => { await window.escena.preparar(${opts}); return window.escena.datos(); })()`);
const vista = flag('vista');
if (vista) save(resolve(vista), await run(`window.escena.prueba()`));
else {
  for (const capa of await run('window.escena.capas')) save(join(root, 'public/mockups', id, `${capa}.webp`), await run(`window.escena.capa('${capa}')`));
  // las superficies del grupo (superficie-*) no llevan malla: solo sus capas
  if (meta) {
    const file = join(root, 'src/lib/mockups/escenas', `${id}.json`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify({ ...meta, capas: await run('window.escena.capas') })}\n`);
  }
}
console.timeEnd(id);
ws.close();
process.exit(0);
