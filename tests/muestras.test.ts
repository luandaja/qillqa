// Las fotos de muestra de los huecos: qué se ve, qué se corta y qué no sale nunca de la pantalla.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { loadPictures, model, root, sourcesFrom } from '../tools/engine-node';
import { loadRemembered } from '../tools/load-templates';
import { enHoja, newDesign, newImage, newShape, type Design, type ImageLayer, type ShapeLayer, type Sources } from '../src/lib/botones/model';
import { MUESTRAS, archivoMuestra, claveMuestra, esRecorte, imagenDe, leerMuestra, limpiarMuestra, muestraDe } from '../src/lib/botones/muestras';
import { outlineOf } from '../src/lib/botones/pieza';
import { packCopy, readCopy } from '../src/lib/botones/respaldo';
import { decodeDesigns, encodeDesigns, shareText } from '../src/lib/botones/share';
import { fitsOf, fromTemplate } from '../src/lib/botones/templates/engine';
import { review } from '../src/lib/productos/revision';
import { areaIn } from '../src/lib/productos/superficies';

const hueco = (o: Partial<ImageLayer> = {}): ImageLayer => ({ ...newImage('', 60, 1), name: 'Foto', ...o });
const con = (layers: ImageLayer[], shape: Design['shape'] = 'round'): Design => ({ ...newDesign(shape), layers });
const fuentes = async (...list: Design[]) => sourcesFrom(await loadPictures(list)) as unknown as Sources;
const K = 5;
function pixeles(d: Design, src: Sources) {
  const c = createCanvas(69 * K, 69 * K), ctx = c.getContext('2d');
  model.paint(ctx, d, K, src);
  const { data } = ctx.getImageData(0, 0, c.width, c.height);
  return { data, en: (x: number, y: number) => [...data.subarray(((Math.round((y + 34.5) * K)) * c.width + Math.round((x + 34.5) * K)) * 4).subarray(0, 4)] };
}
const distintos = (a: Uint8ClampedArray, b: Uint8ClampedArray) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 12) n++; return n; };

test('cada muestra tiene su imagen, todas livianas, y ninguna sobra', () => {
  const dir = join(root, 'public/botones/muestras'), files = readdirSync(dir).filter((f) => f.endsWith('.webp'));
  assert.deepEqual(files.sort(), MUESTRAS.map((n) => archivoMuestra(claveMuestra(n)).split('/').at(-1)!).sort());
  assert.ok(files.reduce((s, f) => s + statSync(join(dir, f)).size, 0) < 250_000);
});

test('`muestra` se lee con lista blanca; lo que no existe cae en la neutra, según la forma del hueco', () => {
  assert.deepEqual(leerMuestra('pareja@500,380,560,350'), { n: 'pareja', marca: [500, 380, 560, 350] });
  assert.deepEqual(leerMuestra('pareja'), { n: 'pareja' });
  assert.deepEqual(leerMuestra('pareja@500,380,5600,350'), { n: 'pareja' });
  for (const bad of ['gato', 'pareja@1,2', '../pareja', 'constructor', '', 4, null, 'pareja@500,380,560,350<b>']) assert.equal(leerMuestra(bad), undefined, String(bad));
  const n = (o: Partial<ImageLayer>) => muestraDe(hueco(o)).n, mask = (size: number, h: number) => ({ shape: 'rect' as const, size, h, stroke: 0, color: '#ffffff' });
  assert.equal(n({ muestra: 'gato' }), 'viajera');
  for (const [w, h] of [[64, 41], [89, 29], [22, 60]]) assert.equal(n({ name: 'Foto 3', mask: mask(w, h) }), w === 64 ? 'amigas' : 'viajera');
  assert.equal(new Set([1, 2, 3, 4].map((i) => n({ name: `Foto ${i}` }))).size, 4, 'una cabina de cuatro no repite');
  assert.equal(imagenDe(hueco({ photo: 'abc', muestra: 'pareja' })), 'abc');
});

test('las que declaran las plantillas existen y están bien escritas', async () => {
  for (const t of await loadRemembered()) {
    const d = fromTemplate(t, 'product' in t ? areaIn(t.product, undefined, t.zone)! : fitsOf(t)[0]);
    for (const l of d.layers) if (l.type === 'image' && l.muestra !== undefined) assert.equal(limpiarMuestra(l.muestra), l.muestra, `${t.id}: «${l.muestra}»`);
  }
});

test('el hueco se ve con su muestra, su filtro y su marca; con la foto puesta no queda nada de eso', async () => {
  const a = con([hueco()]), b = con([hueco({ muestra: 'pareja@500,600,400,250' })]), duo = con([hueco({ filter: { ...newImage('', 1, 1).filter, mode: 'duo', dark: '#400000', light: '#ffd0d0' } })]);
  const src = await fuentes(a, b), ver = (d: Design) => pixeles(d, src);
  assert.ok(distintos(ver(a).data, ver(b).data) > 5000);
  const [r, , azul] = ver(duo).en(20, 18);
  assert.ok(r > azul + 30, 'el duotono tiñe la muestra');
  // la etiqueta blanca, donde la pide la muestra: 100 milésimas bajo el centro
  assert.deepEqual(ver(b).en(-7.5, 4.2), [255, 255, 255, 255]);
  // con foto da igual qué muestra tenga
  const foto = createCanvas(200, 200); foto.getContext('2d').fillStyle = '#336699'; foto.getContext('2d').fillRect(0, 0, 200, 200);
  const real: Sources = { ...src, image: () => foto as never };
  assert.equal(distintos(ver(con([hueco({ photo: 'x' })])).data, ver(con([hueco({ photo: 'x', muestra: 'pareja' })])).data), 0);
  assert.deepEqual(pixeles(con([hueco({ photo: 'x', muestra: 'pareja' })]), real).en(0, 0), [51, 102, 153, 255]);
});

test('la marca entra siempre a lo que se ve, aunque la foto se haya corrido', async () => {
  // visor pedido arriba a la izquierda de una foto corrida: queda fuera del recorte
  const mask = { shape: 'circle' as const, size: 30, x: 10, y: 10, stroke: 0, color: '#ffffff' };
  const d = con([hueco({ mask, w: 60, x: 0, y: 0, muestra: 'pareja@100,100,300,200' })]), src = await fuentes(d), { data } = pixeles(d, src);
  let blancos = 0;
  for (let y = 0; y < 345; y++) for (let x = 0; x < 345; x++) if (Math.hypot(x / K - 44.5, y / K - 44.5) < 14.5 && data[(y * 345 + x) * 4] === 255 && data[(y * 345 + x) * 4 + 2] === 255) blancos++;
  assert.ok(blancos > 300, `${blancos}`);
});

test('lo que se imprime o se descarga no lleva la muestra: gris, con la marca, y el aviso sigue', async () => {
  const d = con([hueco({ muestra: 'pareja@500,600,400,250' })]), src = await fuentes(d), papel = pixeles(d, enHoja(src));
  assert.equal(distintos(papel.data, pixeles(d, { image: () => undefined }).data), 0);
  assert.ok(distintos(papel.data, pixeles(d, src).data) > 5000);
  const polo: Design = { ...con([hueco({ muestra: 'pareja' })], areaIn('polo')!), tech: 'impreso' };
  assert.ok(review(polo, (t) => t, () => 1).some((i) => i.level === 'stop' && /foto/.test(i.text)));
});

test('en un sticker, una muestra sin fondo da la silueta: la misma en pantalla y en la hoja, y la marca no la agranda', async () => {
  const sticker = areaIn('sticker')!, caja = (d: Design, src: Sources) => outlineOf(d, src).box;
  for (const n of MUESTRAS.filter(esRecorte)) {
    const d = con([hueco({ w: 50, muestra: `${n}@500,700,900,240` })], sticker), src = await fuentes(d), [a, b] = [caja(d, src), caja(d, enHoja(src))];
    const full = caja(con([hueco({ w: 50, muestra: 'pareja' })], sticker), await fuentes(con([hueco({ muestra: 'pareja' })])));
    assert.ok(a.x1 - a.x0 < (full.x1 - full.x0) * 0.85, n);
    for (const k of ['x0', 'y0', 'x1', 'y1'] as const) assert.ok(Math.abs(a[k] - b[k]) < 0.4, `${n} ${k}`);
  }
});

test('la muestra viaja en el enlace y en el respaldo; los diseños de antes quedan igual', async () => {
  const d = con([hueco({ muestra: 'pareja@500,380,560,350' }), hueco({ muestra: 'gato' }), hueco(), hueco({ photo: 'mi-foto', muestra: 'mama' })]);
  const via = (await decodeDesigns(shareText(await encodeDesigns([d])))).designs[0].layers as ImageLayer[];
  assert.deepEqual(via.map((l) => [l.photo, l.muestra]), [['', 'pareja@500,380,560,350'], ['', undefined], ['', undefined], ['', 'mama']]);
  assert.ok(!('muestra' in via[2]));
  const copia = (x: Design) => readCopy(packCopy({ designs: [x], photos: new Map(), library: [], settings: {} }));
  // una de una versión más nueva se conserva y aquí se ve la neutra
  const back = (await copia(d)).designs[0].layers as ImageLayer[];
  assert.deepEqual(back.map((l) => l.muestra), ['pareja@500,380,560,350', 'gato', undefined, 'mama']);
  assert.equal(muestraDe(back[1]).n, 'viajera');
  const raro = con([hueco({ muestra: { a: 1 } as never })]);
  assert.ok(!('muestra' in (await copia(raro)).designs[0].layers[0]));
});

test('la penumbra que va sobre la foto, un degradado que termina transparente, llega igual por el enlace', async () => {
  const d: Design = { ...con([]), layers: [{ ...newShape('rect', 70), gradient: true, fill: '#0c0a0a00', fill2: '#0c0a0af0' }] };
  const [l] = (await decodeDesigns(shareText(await encodeDesigns([d])))).designs[0].layers as ShapeLayer[];
  assert.deepEqual([l.fill, l.fill2], ['#0c0a0a00', '#0c0a0af0']);
});
