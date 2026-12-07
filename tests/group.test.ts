// Varias capas a la vez: escalar, girar y mover un conjunto mantiene la composición.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { boundsOf, groupIds, moveLayer, rotateLayer, scaleLayer } from '../src/lib/botones/group';
import { newDesign, newImage, newShape, type ImageLayer, type Layer, type ShapeLayer } from '../src/lib/botones/model';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';

const boxOf = (l: Layer) => (l.type === 'shape' ? { w: l.w + l.stroke, h: l.h + l.stroke } : l.type === 'image' ? { w: l.w, h: l.w } : { w: 10, h: 4 });

/** Una «polaroid»: marco blanco, sombra, foto recortada y cinta, como en un sticker. */
function polaroid() {
  const card = Object.assign(newShape('rect'), { x: 0, y: 0, w: 40, h: 46, stroke: 0, rot: -4 }) as ShapeLayer;
  const shadow = Object.assign(newShape('rect'), { x: 2, y: 2, w: 40, h: 46, stroke: 1, dash: 2 }) as ShapeLayer;
  const photo = newImage('', 36, 1) as ImageLayer;
  Object.assign(photo, { x: 0, y: -4, w: 36 });
  photo.mask = { shape: 'rect', size: 32, h: 30, stroke: 0, color: '#fff', x: 0, y: -4 };
  return [shadow, card, photo];
}

test('escalar el conjunto: posiciones y tamaños crecen igual alrededor del centro', () => {
  const list = polaroid();
  const from = structuredClone(list);
  const b = boundsOf(list, boxOf);
  list.forEach((l, i) => scaleLayer(l, from[i], 0.5, [b.cx, b.cy]));
  const [shadow, card, photo] = list as [ShapeLayer, ShapeLayer, ImageLayer];
  assert.equal(card.w, 20);
  assert.equal(card.h, 23);
  assert.equal(shadow.stroke, 0.5);
  assert.equal(shadow.dash, 1);
  assert.equal(photo.w, 18);
  assert.equal(photo.mask.size, 16);
  assert.equal(photo.mask.h, 15);
  // la distancia entre capas se reduce a la mitad
  assert.ok(Math.abs((shadow.x - card.x) - (from[0].x - from[1].x) / 2) < 0.11);
  // la caja nueva mide la mitad y conserva el centro
  const nb = boundsOf(list, boxOf);
  assert.ok(Math.abs(nb.w - b.w / 2) < 0.3 && Math.abs(nb.cx - b.cx) < 0.2 && Math.abs(nb.cy - b.cy) < 0.2);
});

test('escalar y volver: se recupera el tamaño (sin acumular redondeos al partir de la base)', () => {
  const list = polaroid();
  const from = structuredClone(list);
  list.forEach((l, i) => scaleLayer(l, from[i], 1.37, [0, 0]));
  list.forEach((l, i) => scaleLayer(l, from[i], 1, [0, 0]));
  assert.deepEqual(JSON.parse(JSON.stringify(list)), JSON.parse(JSON.stringify(from)));
});

test('girar el conjunto: cada capa gira y orbita el centro; el recorte de la foto también', () => {
  const list = polaroid();
  const from = structuredClone(list);
  list.forEach((l, i) => rotateLayer(l, from[i], 90, [0, 0]));
  const [shadow, card, photo] = list as [ShapeLayer, ShapeLayer, ImageLayer];
  assert.equal(card.rot, 86);
  assert.deepEqual([shadow.x, shadow.y], [-2, 2]);
  assert.deepEqual([photo.x, photo.y], [4, 0]);
  assert.equal(photo.mask.rot, 90);
  assert.deepEqual([photo.mask.x, photo.mask.y], [4, 0]);
});

test('mover el conjunto arrastra el recorte de la foto', () => {
  const [, , photo] = polaroid() as [ShapeLayer, ShapeLayer, ImageLayer];
  moveLayer(photo, 5, -3);
  assert.deepEqual([photo.x, photo.y, photo.mask.x, photo.mask.y], [5, -7, 5, -7]);
});

test('un grupo se elige entero y viaja al compartir', async () => {
  const list = polaroid();
  list[0].group = list[1].group = 'g1';
  assert.deepEqual(groupIds(list, list[1]), [list[0].id, list[1].id]);
  assert.deepEqual(groupIds(list, list[2]), [list[2].id]);
  const d = newDesign();
  d.layers = list;
  (list[2] as ImageLayer).mask.rot = 12;
  const back = (await decodeDesigns(await encodeDesigns([d]))).designs[0];
  assert.equal(back.layers[0].group, 'g1');
  assert.equal(back.layers[1].group, 'g1');
  assert.equal((back.layers[2] as ImageLayer).mask.rot, 12);
});

test('relleno de tejido: crece con la capa y viaja al compartir (la foto no)', async () => {
  const heart = Object.assign(newShape('heart'), { surface: { kind: 'pattern' as const, pattern: 'tocapu' as const, tile: 4, b: '#ffffff' }, grain: 0.4 }) as ShapeLayer;
  const from = structuredClone(heart);
  scaleLayer(heart, from, 2, [0, 0]);
  assert.equal(heart.surface?.tile, 8);
  const icon = Object.assign(newImage('', 20, 1), { tint: '#b3124c', surface: { kind: 'photo' as const, photo: 'abc' } }) as ImageLayer;
  const d = { ...newDesign(), layers: [heart, icon] as Layer[] };
  const [s, i] = (await decodeDesigns(await encodeDesigns([d]))).designs[0].layers as [ShapeLayer, ImageLayer];
  assert.deepEqual(s.surface, { kind: 'pattern', b: '#ffffff', angle: 135, pattern: 'tocapu', tile: 8 });
  assert.equal(s.grain, 0.4);
  assert.equal(i.surface, undefined);
});
