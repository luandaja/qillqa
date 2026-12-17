// Stickers: el corte sigue al dibujo, con su borde, y varias formas entran en la misma hoja.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assetRef } from '../src/lib/botones/assets';
import { newDesign, newImage, newShape, newText, stickerOf, type Design, type ImageLayer, type Sources } from '../src/lib/botones/model';
import { isSticker, outlineOf, stickerCanvas } from '../src/lib/botones/pieza';
import { A4, cutouts, pack, sheetsFor, stickersSvg } from '../src/lib/botones/plancha';
import { isCutPhoto, swapCut, trimCut } from '../src/lib/botones/recorte';
import { keepReadable, reshape } from '../src/lib/botones/reshape';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { fitsOf, fromTemplate, isAreaTemplate } from '../src/lib/botones/templates/engine';
import { mainColors, tidyCut } from '../src/lib/corte/imagen';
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

test('de una imagen sale un sticker: sin aire, sin velo ni polvo, y del tamaño elegido con su borde', () => {
  const W = 400, H = 300, px = new Uint8ClampedArray(W * H * 4);
  const dot = (cx: number, cy: number, r: number, a = 255) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (Math.hypot(x - cx, y - cy) <= r) px[(y * W + x) * 4 + 3] = a; };
  dot(200, 150, 400, 6); // velo en toda la imagen
  dot(150, 150, 60); dot(260, 150, 8); // la figura y un punto que es parte del dibujo
  dot(380, 20, 0); // polvo
  const cut = tidyCut(px, W, H)!;
  assert.deepEqual([cut.box, cut.solid], [[90, 90, 179, 121], false]);
  assert.equal(px[(20 * W + 380) * 4 + 3], 0);
  assert.equal(tidyCut(new Uint8ClampedArray(W * H * 4), W, H), undefined, 'vacía');
  assert.deepEqual(tidyCut(new Uint8ClampedArray(16).fill(255), 2, 2), { box: [0, 0, 2, 2], solid: true });

  for (const [aspect, w] of [[2, 56], [0.5, 28]] as const) {
    const d = stickerOf('foto', aspect, 'Gato');
    assert.deepEqual([d.shape, d.name, d.layers.length, (d.layers[0] as { w: number }).w], ['sticker:m:contorno', 'Gato', 1, w]);
  }
});

test('los colores para el borde salen de la imagen, sin repetir tonos casi iguales ni contar lo transparente', () => {
  const px = new Uint8ClampedArray(1000 * 4);
  const fill = (from: number, to: number, c: number[]) => { for (let i = from; i < to; i++) px.set(c, i * 4); };
  fill(0, 500, [224, 138, 60, 255]); fill(500, 600, [226, 140, 62, 255]); fill(600, 700, [34, 34, 34, 255]); fill(700, 1000, [0, 0, 255, 0]);
  const colors = mainColors(px);
  assert.equal(colors.length, 2);
  assert.ok(colors[0].startsWith('#e0') && colors[1] === '#222222', colors.join());
  assert.deepEqual(mainColors(new Uint8ClampedArray(40)), []);
});

/* ---------- cambiar la foto de una plantilla recortada ---------- */

const PIC = { gato: [300, 200], jirafa: [100, 400] } as const;
/** Un óvalo que llena la imagen, sin fondo. */
const pics: Sources = {
  photo: () => undefined,
  image: (l) => {
    const size = PIC[l.photo as keyof typeof PIC];
    if (!size) return undefined;
    const c = Object.assign(document.createElement('canvas'), { width: size[0], height: size[1] }), ctx = c.getContext('2d')!;
    ctx.ellipse(size[0] / 2, size[1] / 2, size[0] / 2, size[1] / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    return c;
  },
};
const pet = () => sticker([{ ...newImage('gato', 1, 1), name: 'Foto', w: 45, y: -5 }, { ...newText('NIKKI'), name: 'Nombre', size: 8, y: 22 }], { base: '#fff3e0', edge: 2.5 });

test('al cambiar la foto de un sticker recortado el borde sigue la silueta nueva, en el mismo lugar y sin mover el texto', () => {
  const d = pet(), [l, text] = d.layers, was = structuredClone(text);
  assert.ok(isCutPhoto(d, l));
  swapCut(l, 'jirafa', 1 / 4, { w: 45, h: 30 });
  assert.deepEqual([l.x, l.y, l.w, l.mask.shape], [0, -5, 7.5, 'none'], 'de 30 mm de alto, sin deformarse');
  assert.deepEqual(text, was);
  assert.deepEqual([d.base, d.edge], ['#fff3e0', 2.5]);
  const { loops } = outlineOf({ ...d, layers: [l] }, pics, 'fine');
  assert.equal(loops.length, 1);
  // un óvalo de 7,5 × 30 crecido 2,5 mm; el rectángulo daría unos 431
  near(Math.abs(areaOfLoop(loops[0])), 357, 6, 'óvalo, no rectángulo:');
});

test('solo cuenta la foto sin máscara de un sticker: ni un elemento, ni una foto con forma, ni un botón', () => {
  const d = pet(), l = d.layers[0] as ImageLayer;
  assert.ok(isCutPhoto(d, { ...l, photo: '' }), 'un hueco sí');
  assert.ok(!isCutPhoto(d, { ...l, photo: assetRef('emoji/feliz.svg') }));
  assert.ok(!isCutPhoto(d, { ...l, mask: { ...l.mask, shape: 'circle' } }));
  assert.ok(!isCutPhoto({ shape: 'square' }, l));
  assert.ok(!isCutPhoto(d, d.layers[1]));
});

test('quitar el aire no mueve lo que se ve, aunque la foto esté girada o volteada', () => {
  const l: ImageLayer = { ...newImage('a', 1, 1), w: 40, x: 3, y: 2 };
  trimCut(l, 'b', 2, [0.5, 0, 0.5, 0.5]); // la esquina de arriba a la derecha de una foto de 40 × 20
  assert.deepEqual([l.photo, l.x, l.y, l.w], ['b', 13, -3, 20]);
  const turned: ImageLayer = { ...newImage('a', 1, 1), w: 40, rot: 90, flip: true };
  trimCut(turned, 'b', 2, [0.5, 0, 0.5, 0.5]);
  near(turned.x, 5, 1e-9); near(turned.y, -10, 1e-9);
});
