// El sitio entero guardado en el navegador, para que abra y funcione sin conexión. Al armar el sitio, `armar.mjs` pone aquí la
// lista de archivos con su huella. Cada versión tiene su caja: una página nunca mezcla archivos de dos versiones.
// Para apagarlo algún día: publicar un sw.js que borre las cajas y llame a registration.unregister(); quitar el archivo no basta.
const VERSION = '__VERSION__';
/** [huella, dirección, …otras direcciones con el mismo contenido] */
const FILES = __LISTA__;

const PREFIX = 'qillqa-', BOX = PREFIX + VERSION, ROOT = new URL(self.registration.scope).pathname;
const HASH = new Map(FILES.flatMap(([hash, ...paths]) => paths.map((p) => [ROOT + p, hash])));
/** Dónde se guarda un contenido: por su huella, así la versión siguiente reusa lo que no cambió. */
const keyOf = (hash) => `${ROOT}_copia/${hash}`;
/** La lista de cada caja, para encontrar sus archivos desde la versión siguiente. */
const LIST = `${ROOT}_copia/lista`;
const boxes = async () => (await caches.keys()).filter((k) => k.startsWith(PREFIX));

/** Una respuesta que viene de una redirección no sirve para abrir una página: se rehace. */
const plain = async (res) => (res.redirected ? new Response(await res.blob(), { headers: res.headers }) : res);

async function fill() {
  const box = await caches.open(BOX), queue = [...FILES];
  const work = async () => {
    for (let next; (next = queue.shift());) {
      const [hash, path] = next, key = keyOf(hash);
      // lo que ya bajó: en un intento anterior o en otra versión
      if (await box.match(key)) continue;
      const had = await caches.match(key);
      if (had) { await box.put(key, had); continue; }
      const res = await fetch(`${ROOT}${path}?v=${hash}`, { cache: 'reload', credentials: 'same-origin' });
      if (!res.ok && path !== '404.html') throw new Error(`${path}: ${res.status}`);
      await box.put(key, await plain(res));
    }
  };
  await Promise.all(Array.from({ length: 8 }, work));
  await box.put(LIST, Response.json(Object.fromEntries(HASH)));
}

self.addEventListener('install', (e) => e.waitUntil(fill()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // la anterior se queda: otra pestaña puede seguir abierta con ella
  const old = (await boxes()).filter((k) => k !== BOX);
  await Promise.all(old.slice(0, -1).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
// solo cuando la persona toca «Actualizar»
self.addEventListener('message', (e) => { if (e.data === 'actualizar') void self.skipWaiting(); });

async function stored(path) {
  const hash = HASH.get(path);
  return hash && (await caches.open(BOX)).match(keyOf(hash));
}
/** Un archivo de la versión anterior, que otra pestaña todavía usa y que en el sitio ya no está. */
async function earlier(path) {
  for (const k of await boxes()) {
    if (k === BOX) continue;
    const box = await caches.open(k), list = await (await box.match(LIST))?.json(), was = list?.[path] && (await box.match(keyOf(list[path])));
    if (was) return was;
  }
}
async function answer(request, url) {
  const page = request.mode === 'navigate';
  const path = url.pathname;
  const hit = await stored(path);
  if (hit) return hit;
  // una dirección sin la barra del final
  if (page && HASH.has(`${path}/`)) return Response.redirect(`${path}/${url.search}`, 302);
  const before = page ? undefined : await earlier(path);
  if (before) return before;
  try { return await fetch(request); } catch (err) {
    const lost = page && (await stored(`${ROOT}404.html`));
    if (lost) return new Response(await lost.blob(), { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
    throw err;
  }
}
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(ROOT) || url.pathname === `${ROOT}sw.js`) return;
  e.respondWith(answer(e.request, url));
});
