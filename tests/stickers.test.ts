// Stickers: el corte sigue al dibujo, con su borde, y varias formas entran en la misma hoja.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, newShape, newText, type Design, type Sources } from '../src/lib/botones/model';
import { isSticker, outlineOf, stickerCanvas } from '../src/lib/botones/pieza';
import { A4, cutouts, pack, sheetsFor, stickersSvg } from '../src/lib/botones/plancha';
import { keepReadable, reshape } from '../src/lib/botones/reshape';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { fitsOf, fromTemplate, isAreaTemplate } from '../src/lib/botones/templates/engine';
import { areaOfLoop } from '../src/lib/corte/trazo';
import { needsOf } from '../src/lib/productos/materiales';
import { loadTemplates } from '../tools/load-templates';
import '../tools/engine-node';

const none: Sources = { image: () => undefined, photo: () => undefined };
const sticker = (layers: Design['layers'], over: Partial<Design> = {}): Design => ({ ...newDesign('sticker:m:contorno'), layers, ...over });
const widthOf = (d: Design) => { const { x0, x1 } = outlineOf(d, none, 'fine').box; return x1 - x0; };
const near = (a: number, b: number, tol: number, say = '') => assert.ok(Math.abs(a - b) <= tol, `${say} ${a} ≠ ${b}`);

test('el corte va a la distancia pedida del dibujo, parejo en todo el contorno', () => {
  for (const edge of [0, 1, 2.5, 6]) {
    const { loops } = outlineOf(sticker([newShape('circle', 30)], { edge }), none, 'fine');
    assert.equal(loops.length, 1);
    for (const [x, y] of loops[0]) near(Math.hypot(x, y), 15 + edge, 0.12, `borde ${edge}:`);
  }
});

test('un hueco no se corta, lo que casi se toca queda unido y lo lejano sale aparte', () => {
  const ring = { ...newShape('circle', 30), filled: false, stroke: 3 };
  assert.equal(outlineOf(sticker([ring]), none).loops.length, 1, 'el centro del aro queda en el sticker');
  const pair = (gap: number) => [{ ...newShape('rect', 10), x: -5 - gap / 2 }, { ...newShape('rect', 10), x: 5 + gap / 2 }];
  assert.equal(outlineOf(sticker(pair(5)), none).loops.length, 1);
  assert.equal(outlineOf(sticker(pair(20)), none).loops.length, 2);
  assert.equal(outlineOf(sticker(pair(20), { edge: 8 }), none).loops.length, 2);
  assert.equal(outlineOf(sticker([]), none).loops.length, 0, 'sin dibujo no hay corte');
});

test('el dibujo entra entero aunque se salga del área, y mover una capa mueve el corte', () => {
  const at = (x: number) => outlineOf(sticker([{ ...newShape('circle', 20), x }]), none, 'fine').box;
  near(at(28).x1, 28 + 10 + 2, 0.15);
  near(at(10).x0 - at(0).x0, 10, 0.1);
  const c = stickerCanvas(sticker([newShape('circle', 30)]), 10, none);
  near(c.width, 342, 4);
  assert.equal(c.getContext('2d')!.getImageData(1, 1, 1, 1).data[3], 0, 'fuera del borde es transparente');
});

test('de botón a sticker y de vuelta: queda igual y no arrastra el borde', () => {
  const d: Design = { ...newDesign('round'), layers: [{ ...newText('HOLA'), color: '#18211d' }, newShape('circle', 40)] }, was = structuredClone(d);
  reshape(d, 'sticker:m:contorno');
  assert.ok(isSticker(d.shape) && d.bg.kind === 'none' && d.base === '#ffffff');
  d.edge = 4;
  reshape(d, 'round');
  assert.deepEqual(d, was);
});

test('un sticker compartido conserva su borde, y un borde imposible se corrige', async () => {
  const send = async (edge: number) => (await decodeDesigns(await encodeDesigns([sticker([newShape('circle', 30)], { edge, base: '#161616' })]))).designs[0];
  assert.deepEqual([(await send(0)).edge, (await send(3.5)).edge, (await send(90)).edge, (await send(0)).base], [0, 3.5, 8, '#161616']);
});

test('la hoja: nada se encima ni se sale, y no se pierde ninguna copia', () => {
  const boxes = Array.from({ length: 60 }, (_, i) => ({ w: 20 + ((i * 37) % 70), h: 15 + ((i * 53) % 90) })), pages = pack(boxes, A4);
  assert.deepEqual(pages.flat().map((s) => s.i).sort((a, b) => a - b), boxes.map((_, i) => i));
  for (const page of pages) for (const a of page) {
    assert.ok(a.x + boxes[a.i].w <= A4[0] && a.y + boxes[a.i].h <= A4[1]);
    for (const b of page) if (a !== b) assert.ok(a.x + boxes[a.i].w <= b.x || b.x + boxes[b.i].w <= a.x || a.y + boxes[a.i].h <= b.y || b.y + boxes[b.i].h <= a.y, `${a.i} sobre ${b.i}`);
  }
});

test('el SVG de corte trae un trazo por copia, en mm y del tamaño real', () => {
  const list = cutouts([sticker([newShape('circle', 30)], { qty: 3 }), sticker([newShape('rect', 50)], { qty: 1 })], none, 'fine');
  const svg = stickersSvg(list, sheetsFor(list)[0]);
  assert.match(svg, /width="210mm" height="297mm"/);
  const paths = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(paths.length, 4);
  const spans = paths.map((d) => { const xs = [...d.matchAll(/([\d.]+) [\d.]+/g)].map((m) => Number(m[1])); return Math.max(...xs) - Math.min(...xs); }).sort((a, b) => a - b);
  near(spans[0], 34, 0.2); near(spans[3], 54, 0.2);
});

test('las plantillas de sticker salen de una sola pieza en todos sus tamaños, con un contorno liviano', async () => {
  const all = (await loadTemplates()).filter((t) => isAreaTemplate(t) && t.product === 'sticker');
  assert.ok(all.length >= 15);
  for (const t of all) for (const on of fitsOf(t)) {
    const d = fromTemplate(t, on), { loops } = outlineOf(d, none, 'fine');
    assert.equal(loops.length, 1, `${t.id} en ${on}: ${loops.length} partes`);
    assert.ok(loops[0].length < 1200 && Math.abs(areaOfLoop(loops[0])) > 100, `${t.id}: ${loops[0].length} puntos`);
    // más grande, crece todo: es la misma silueta
    if (on === 'sticker:l:contorno') near(widthOf(d), widthOf(fromTemplate(t, 'sticker:m:contorno')) * 1.5, 1.2, t.id);
  }
});

test('lo que se compra: hojas adhesivas, no «3 stickers»', () => {
  const one = sticker([newShape('circle', 30)], { qty: 40 }), text = needsOf([{ design: one, inks: [], art: [34, 34] }], 30).buy.flatMap((g) => g.lines.map((l) => l.text));
  assert.deepEqual(text, ['Papel o vinil adhesivo imprimible, A4: 2 hojas']);
});

test('con un borde del color del texto, el texto cambia de tinta para leerse; lo que va sobre una figura no', () => {
  const d = sticker([{ ...newText('HOLA'), color: '#18211d' }, { ...newShape('rect', 50), y: 30 }, { ...newText('ABAJO'), color: '#161616', y: 30 }], { base: '#161616' });
  keepReadable(d);
  const inks = d.layers.filter((l) => l.type === 'text').map((l) => l.color);
  assert.notEqual(inks[0], '#18211d');
  assert.equal(inks[1], '#161616');
});
