// Superficies, cambio de producto, revisión y corte: lo que sostiene a los productos además de los botones.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { SHAPES, type ShapeId } from '../src/lib/botones/config';
import { framesFit } from '../src/lib/botones/frames';
import { fitted, layerBox, newDesign, newImage, newShape, newText, type Design, type Sources, type TextLayer } from '../src/lib/botones/model';
import { reshape } from '../src/lib/botones/reshape';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { fitsOf, fromTemplate, isAreaTemplate } from '../src/lib/botones/templates/engine';
import { drawing } from '../src/lib/botones/templates/kit';
import { cutSvg } from '../src/lib/corte/svg';
import { separate } from '../src/lib/corte/tintas';
import { areaOfLoop, contours, simplify } from '../src/lib/corte/trazo';
import { PRODUCTS, TECHS } from '../src/lib/productos/catalogo';
import { guideFor } from '../src/lib/productos/guia';
import { review } from '../src/lib/productos/revision';
import { AREA_IDS, areaIn, areaOf, extent, isSurface, shapeOf, type SurfaceId } from '../src/lib/productos/superficies';
import { loadRemembered } from '../tools/load-templates';
import '../tools/engine-node';

const same = (l: TextLayer) => l;
const one = () => 1;
const check = (d: Design) => review(d, same, one);
const on = (shape: SurfaceId, ...layers: Design['layers']): Design => ({ ...newDesign(shape), layers });
const none: Sources = { image: () => undefined, photo: () => undefined };
const canvas = (w: number, h: number) => createCanvas(w, h) as unknown as HTMLCanvasElement;

test('cada medida de cada producto es una superficie con área, escena, malla y guía', () => {
  for (const id of AREA_IDS) {
    const a = areaOf(id)!, [w, h] = extent(shapeOf(id));
    // las cartas van en mm con decimales (las medidas de Cricut salen de pulgadas)
    assert.deepEqual([w, Math.round(h * 100) / 100], [a.zone.w, a.zone.h], id);
    // el sticker y la carta no tienen vista puesta: se ven tal cual
    assert.ok(a.product.contour || !a.product.worn || a.size.scene[a.zoneId], `${id}: sin escena`);
    assert.ok(a.size.ref[a.zone.mesh ?? 'main'] > 0, `${id}: sin ancho de referencia`);
    for (const tech of a.product.techs) assert.ok(guideFor(a, tech).facts.every(([, v]) => v), `${id}: guía incompleta`);
  }
  for (const p of Object.values(PRODUCTS)) for (const s of p.sizes) assert.deepEqual(Object.keys(s.zones), Object.keys(p.zones), `${p.id} ${s.id}`);
  assert.ok(!isSurface('polo:xxl:frente') && !isSurface('toString') && isSurface('heart'));
  assert.equal(areaIn('gorro', 'bucket', 'espalda'), 'gorro:bucket:frente');
});

test('pasar de botón a producto y volver: cabe, cambia el fondo y no pierde capas', () => {
  const d = on('round', { ...newText('HOLA'), x: 10, y: -12, size: 9, maxW: 40 }, newShape('circle', 58));
  d.frame = { id: 'liso', width: 5, a: '#000000', b: '#ffffff' } as Design['frame'];
  const reach = () => Math.max(...d.layers.map((l) => { const b = layerBox(l); return Math.max(2 * Math.abs(l.x) + b.w, 2 * Math.abs(l.y) + b.h); }));
  const { size } = d.layers[0] as TextLayer;
  reshape(d, 'polo:m:frente');
  assert.equal(d.bg.kind, 'none');
  assert.equal(d.base, PRODUCTS.polo.colors[0][0]);
  assert.ok(reach() > 240 && reach() < 251, `llenaba el botón y llena el polo: ${reach()}`);
  assert.ok(d.frame && !framesFit(d.shape), 'el marco queda guardado');
  // ida y vuelta por varios productos: queda como estaba
  for (const to of ['gorro:gorra:frente', 'auto:gx3:banda', 'tomatodo:q40:frente', 'polo:n8:pecho', 'round'] as SurfaceId[]) reshape(d, to);
  assert.equal(d.bg.kind, 'solid');
  assert.equal(d.base, undefined);
  assert.ok(Math.abs((d.layers[0] as TextLayer).size / size - 1) < 0.06, `quedó de ${(d.layers[0] as TextLayer).size}`);
  assert.equal(d.layers.length, 2);
});

test('cambiar entre formas de botón conserva el fondo', () => {
  for (const to of Object.keys(SHAPES) as ShapeId[]) {
    const d = on('square', newText('A'));
    d.bg.a = '#123456';
    reshape(d, to);
    assert.deepEqual([d.bg.kind, d.bg.a, d.base], ['solid', '#123456', undefined]);
  }
});

test('un producto compartido vuelve igual; uno desconocido se abre como botón', async () => {
  const d = { ...on('polo:n8:espalda', { ...newText('LUZ'), maxW: 90 }, drawing('M-5-5L5-5L0 5Z', [10, 10], { fill: '#c3242f' })), base: '#24272b', tech: 'impreso' as const };
  const [back] = (await decodeDesigns(await encodeDesigns([d]))).designs;
  assert.deepEqual([back.shape, back.base, back.tech, back.bg.kind], [d.shape, d.base, d.tech, 'none']);
  assert.equal((back.layers[0] as TextLayer).maxW, 90);
  assert.deepEqual((back.layers[1] as { drawing?: unknown }).drawing, { d: 'M-5-5L5-5L0 5Z', box: [10, 10] });
  const odd = await decodeDesigns(await encodeDesigns([{ ...d, shape: 'taza:s:frente' as SurfaceId }]));
  assert.equal(odd.designs[0].shape, 'square');
  assert.equal(odd.notes.length, 1);
});

test('un dibujo compartido solo acepta datos de trazo', async () => {
  const d = on('round', { ...drawing('M0 0L1 1Z', [1, 1]), drawing: { d: 'M0 0"/><script>', box: [1, 1] } });
  const [back] = (await decodeDesigns(await encodeDesigns([d]))).designs;
  assert.equal((back.layers[0] as { drawing?: unknown }).drawing, undefined);
});

test('la revisión avisa lo que la técnica no aguanta', () => {
  const text = (o: Partial<TextLayer>) => ({ ...newText('HOLA'), size: 40, color: '#161616', ...o });
  const says = (d: Design, re: RegExp, level?: string) => check(d).some((i) => re.test(i.text) && (!level || i.level === level));
  assert.deepEqual(check(on('polo:m:frente', text({}))), []);
  assert.ok(says(on('polo:m:frente'), /nada que cortar/, 'stop'));
  assert.ok(says(on('polo:m:frente', text({ size: 5 })), /mínimo 6 mm/));
  assert.ok(says(on('polo:m:frente', text({ x: 120 })), /se sale/));
  assert.ok(says(on('polo:m:frente', text({ color: '#f4f2ec' })), /no se va a ver/, 'stop'));
  assert.ok(says(on('polo:m:frente', text({}), text({ color: '#c3242f' }), text({ color: '#2763b3' })), /3 colores/));
  assert.ok(says(on('polo:m:frente', text({ opacity: 0.5 })), /transparencia/));
  assert.ok(!says({ ...on('polo:m:frente', text({ opacity: 0.5 })), tech: 'impreso' }, /transparencia/), 'impreso aguanta transparencias');
  assert.deepEqual(check(on('round', text({ size: 1 }))), [], 'los botones no pasan por aquí');
});

test('la revisión cuenta los colores que de verdad se cortan', () => {
  const colors = (d: Design) => check(d).map((i) => i.text).filter((t) => /colores/.test(t));
  const word = { ...newText('HOLA'), size: 60, color: '#f8f8f6' };
  const framed = { ...on('polo:m:frente', word), base: '#24272b', frame: { id: 'liso', width: 5, a: '#c3242f', b: '#2763b3' } as Design['frame'] };
  assert.deepEqual(colors(framed), [], 'el marco guardado del botón no cuenta');
  const faded = { ...newShape('circle', 90, '#c3242f'), gradient: true, fill2: '#2763b3' };
  assert.deepEqual(colors({ ...framed, layers: [faded, word] }), [], 'un degradado sale de un solo color');
  const star = { ...newImage('asset:x', 50, 1), tint: '#24272b' };
  assert.ok(check({ ...framed, layers: [star] }).some((i) => i.level === 'stop' && /casi del mismo color/.test(i.text)));
  assert.ok(check({ ...framed, layers: [{ ...word, outline: 0.3, outlineColor: '#c3242f' }] }).some((i) => /línea de 0,3 mm/.test(i.text)));
  assert.equal(check({ ...framed, layers: [{ ...word, text: '  ' }] })[0].level, 'stop');
});

test('un botón con trama vuelve del polo con su trama, y el texto siempre se lee', () => {
  const d = on('round', { ...newText('HOLA'), color: '#ffffff' });
  Object.assign(d.bg, { kind: 'pattern', a: '#b3124c', pattern: 'rombos' });
  reshape(d, 'polo:m:frente');
  assert.notEqual((d.layers[0] as TextLayer).color, '#ffffff', 'blanco sobre polo blanco no se ve');
  reshape(d, 'round');
  assert.deepEqual([d.bg.kind, d.bg.a, d.button], ['pattern', '#b3124c', undefined]);
});

test('el contorno sigue un círculo con precisión de corte y respeta los huecos', () => {
  const N = 200, at = new Float32Array(N * N);
  // corona de radios 80 y 40 px, con borde suave como el de un canvas
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const r = Math.hypot(x + 0.5 - N / 2, y + 0.5 - N / 2);
    at[y * N + x] = Math.max(0, Math.min(1, 80.5 - r)) * Math.max(0, Math.min(1, r - 39.5));
  }
  const loops = contours({ w: N, h: N, at });
  assert.equal(loops.length, 2);
  const areas = loops.map(areaOfLoop).sort((a, b) => Math.abs(b) - Math.abs(a));
  assert.ok(areas[0] * areas[1] < 0, 'el hueco gira al revés');
  for (const loop of loops) for (const [x, y] of simplify(loop, 0.1)) {
    const r = Math.hypot(x - N / 2 + 0.5, y - N / 2 + 0.5), off = Math.min(Math.abs(r - 80), Math.abs(r - 40));
    assert.ok(off < 0.75, `punto a ${off.toFixed(2)} px del borde`);
  }
});

test('el corte sale por color, en mm, soldado y en espejo si hace falta', () => {
  const box = (x: number, color: string) => ({ ...newShape('rect', 40, color), h: 20, x });
  // dos rectángulos rojos que se tocan = una sola pieza; el blanco, aparte
  const d = on('polo:m:frente', box(-80, '#c3242f'), box(-50, '#c3242f'), box(60, '#f8f8f6'));
  const inks = separate(d, canvas, none);
  assert.deepEqual(inks.map((i) => [i.name, i.paths.length]), [['blanco', 1], ['rojo', 1]]);
  const xs = inks[1].paths[0].map(([x]) => x);
  // de -100 a -30 desde el centro de un área de 250
  assert.ok(Math.abs(Math.min(...xs) - 25) < 0.15 && Math.abs(Math.max(...xs) - 95) < 0.15, `${Math.min(...xs)}–${Math.max(...xs)}`);
  const svg = cutSvg(inks, [250, 300], { title: 'Polo <1>', mirror: true });
  assert.match(svg, /width="250mm" height="300mm"/);
  assert.match(svg, /Polo &#60;1&#62;/);
  const first = Number(/id="rojo"[^>]*d="M([\d.]+)/.exec(svg)![1]);
  assert.ok(first >= 154.8 && first <= 225.2, `en espejo queda a la derecha: ${first}`);
});

test('lo de arriba recorta a lo de abajo: ningún color se monta sobre otro', () => {
  const big = newShape('rect', 100, '#c3242f'), small = newShape('rect', 40, '#f8f8f6');
  const red = separate(on('polo:m:frente', big, small), canvas, none).find((i) => i.name === 'rojo')!;
  assert.equal(red.paths.length, 2, 'borde y hueco');
});

test('técnicas: mínimos coherentes', () => {
  for (const t of Object.values(TECHS)) assert.ok(t.cap > t.line && t.inks >= 1);
});

test('cada zona tiene su escena completa: malla, capas e imágenes', () => {
  const root = join(import.meta.dirname, '..');
  const scenes = new Set(Object.values(PRODUCTS).flatMap((p) => p.sizes.flatMap((z) => Object.values(z.scene))));
  for (const id of scenes) {
    const s = JSON.parse(readFileSync(join(root, `src/lib/mockups/escenas/${id}.json`), 'utf8'));
    const meshes = [s, ...Object.values(s.mallas ?? {})] as { grid: [number, number]; points: unknown[] }[];
    for (const m of meshes) assert.ok(m.points.length > 0 && m.points.flat(9).length === m.grid[0] * m.grid[1] * 2, `${id}: ${m.points.flat(9).length} con malla ${m.grid}`);
    for (const c of s.capas) assert.ok(existsSync(join(root, `public/mockups/${id}/${c}.webp`)), `${id}/${c}`);
  }
});

test('un nombre largo entra en su ancho aunque la letra sea enorme, con su sombra en proporción', () => {
  const l = { ...newText('MAXIMILIANO'), font: 'Anton', size: 108, maxW: 99, shadowX: 4, shadowY: 4 };
  const small = fitted(l);
  assert.ok(Math.abs(layerBox(l).w - 99) < 2, `${layerBox(l).w}`);
  assert.ok(Math.abs(small.shadowX! / small.size - 4 / 108) < 1e-9);
});

test('cualquier botón vuelve idéntico de un producto, y lo que se editó allá conserva el cambio', async () => {
  for (const t of (await loadRemembered()).filter((x) => !isAreaTemplate(x))) {
    const d = fromTemplate(t, fitsOf(t)[0]), was = structuredClone(d);
    reshape(d, 'polo:m:frente');
    reshape(d, 'tomatodo:q40:frente');
    reshape(d, was.shape);
    assert.deepEqual(d, was, t.id);
  }
  const d = on('square', { ...newText('ANA'), size: 10, maxW: 40 }, newShape('circle', 60, '#f4cc2e'));
  reshape(d, 'polo:m:frente');
  (d.layers[0] as TextLayer).text = 'LUZ';
  reshape(d, 'square');
  const [word, disc] = d.layers as [TextLayer, { w: number }];
  assert.equal(word.text, 'LUZ');
  assert.ok(Math.abs(word.size - 10) < 0.01 && disc.w === 60, `${word.size} ${disc.w}`);
});
