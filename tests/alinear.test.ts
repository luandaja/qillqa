// Textos alineados a un lado: el margen no se mueve al escribir, y cambiar de lado no hace saltar lo que se ve.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas } from '@napi-rs/canvas';
import { alCentro, alinear, centrarEn, girarA } from '../src/lib/botones/alinear';
import { boundsOf, scaleLayer } from '../src/lib/botones/group';
import { layerBox, newDesign, newText, onFrame, newFrame, paint, type Design, type Layer, type Sources, type TextLayer } from '../src/lib/botones/model';
import { reshape } from '../src/lib/botones/reshape';
import { packCopy, readCopy } from '../src/lib/botones/respaldo';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { separate } from '../src/lib/corte/tintas';
import { faceBox, shapeOf } from '../src/lib/productos/superficies';
import { review } from '../src/lib/productos/revision';
import { spread } from '../src/lib/proyectos/maestro';
import '../tools/engine-node';

const none: Sources = { image: () => undefined, photo: () => undefined };
const txt = (o: Partial<TextLayer> = {}): TextLayer => ({ ...newText('HOLA'), font: 'Anton', weight: 400, size: 6, color: '#000000', ...o });
const on = (...layers: Layer[]): Design => ({ ...newDesign('square'), layers, bg: { ...newDesign('square').bg, kind: 'solid', a: '#ffffff' } });
const K = 8;
/** Caja de la tinta, en mm desde el centro. Cada renglón pedido: de `y0` a `y1`. */
function ink(d: Design, y0 = -99, y1 = 99) {
  const { side } = shapeOf(d.shape), c = createCanvas(side * K, side * K), ctx = c.getContext('2d') as unknown as CanvasRenderingContext2D;
  paint(ctx, d, K, none);
  const { data } = ctx.getImageData(0, 0, c.width, c.height), half = side / 2;
  let [l, r, t, b] = [99, -99, 99, -99];
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (data[(y * c.width + x) * 4] < 128 && data[(y * c.width + x) * 4 + 3] > 128) {
    const mx = x / K - half, my = y / K - half;
    if (my < y0 || my > y1) continue;
    l = Math.min(l, mx); r = Math.max(r, mx); t = Math.min(t, my); b = Math.max(b, my);
  }
  return { l, r, t, b };
}
const near = (a: number, b: number, tol = 0.17, why = '') => assert.ok(Math.abs(a - b) <= tol, `${why} ${a.toFixed(2)} ≠ ${b.toFixed(2)}`);

test('al escribir más, el margen no se mueve; con varios renglones, todos llegan a ese lado', () => {
  const short = ink(on(txt({ text: 'HI', x: -20, align: 'left' }))), long = ink(on(txt({ text: 'HOLA MUNDO', x: -20, align: 'left' })));
  near(short.l, long.l); assert.ok(long.r > short.r + 5);
  for (const spacing of [0, 1]) {
    const a = ink(on(txt({ text: 'H', x: 20, align: 'right', spacing }))), b = ink(on(txt({ text: 'HOLA H', x: 20, align: 'right', spacing })));
    near(a.r, b.r, 0.17, `espaciado ${spacing}`); assert.ok(a.r <= 20.1 && a.r > 19);
  }
  for (const align of ['left', 'right'] as const) {
    const d = on(txt({ text: 'HOLA\nH', align })), up = ink(d, -99, 0), down = ink(d, 0.5, 99);
    if (align === 'left') near(up.l, down.l); else near(ink(on(txt({ text: 'H\nHOLA H', align })), -99, 0).r, ink(on(txt({ text: 'H\nHOLA H', align })), 0.5, 99).r);
  }
});

test('cambiar de lado no mueve lo que se ve, con giro, contorno, sombra, espaciado o tope de ancho', () => {
  for (const o of [{}, { rot: 30 }, { rot: -90, y: 8 }, { outline: 0.8 }, { spacing: 1.5 }, { shadowX: 1, shadowY: 1, shadowBlur: 0, shadowColor: '#000000' }, { text: 'MAXIMILIANO', maxW: 20 }, { text: 'SÍ,\nMAÑANA' }] as Partial<TextLayer>[]) {
    const l = txt({ x: 3, ...o }), a = ink(on(l)), box = boundsOf([l], (x) => layerBox(x));
    for (const to of ['left', 'right', undefined] as const) {
      alinear(l, to);
      const b = ink(on(l)), now = boundsOf([l], (x) => layerBox(x));
      for (const k of ['l', 'r', 't', 'b'] as const) near(a[k], b[k], 0.2, `${JSON.stringify(o)} ${to} ${k}`);
      for (const k of ['x0', 'x1', 'y0', 'y1'] as const) near(box[k], now[k], 0.02, `caja ${JSON.stringify(o)} ${to} ${k}`);
    }
    assert.equal('align' in l, false);
    near(l.x, 3, 0.03);
  }
});

test('la letra se achica hacia su margen, y en curva la alineación no cuenta', () => {
  const l = txt({ text: 'MAXIMILIANO DE LA CRUZ', x: -15, maxW: 25, align: 'left' }), b = layerBox(l);
  near(b.w, 25, 0.5); near(l.x + b.cx! - b.w / 2, -15, 0.05);
  const c = txt({ curve: 80 });
  assert.deepEqual(layerBox({ ...c, align: 'right' }), layerBox(c));
  assert.deepEqual(ink(on({ ...c, align: 'right' })), ink(on(c)));
});

test('girar, centrar y escalar miran lo que se ve', () => {
  const l = txt({ text: 'HOLA MUNDO', x: -20, y: 5, align: 'left' }), mid = () => { const [dx, dy] = alCentro(l); return [l.x + dx, l.y + dy]; };
  const [x, y] = mid();
  girarA(l, 90); near(mid()[0], x, 0.02); near(mid()[1], y, 0.02);
  centrarEn(l, { x: 0, y: 0 }); near(mid()[0], 0, 0.02); near(mid()[1], 0, 0.02);
  const s = txt({ x: -20, align: 'left' }), was = structuredClone(s);
  scaleLayer(s, was, 0.5, [0, 0]);
  near(ink(on(s)).l, ink(on(was)).l / 2, 0.2);
});

test('corte, revisión, cambio de producto, enlace y respaldo', async () => {
  const l = txt({ text: 'ANA', x: -24, align: 'left' }), d = on(l);
  const out = (align?: 'left' | 'right') => review({ ...newDesign('polo:m:pecho'), layers: [txt({ text: 'ANA MARÍA', size: 10, x: -faceBox(shapeOf('polo:m:pecho'))[0] / 2 + 1, align })] }, (t) => t, () => 1).some((i) => /se sale/.test(i.text));
  assert.deepEqual([out('left'), out('right'), out()], [false, true, true]);
  const polo = structuredClone(d);
  reshape(polo, 'polo:m:pecho');
  assert.equal((polo.layers[0] as TextLayer).align, 'left');
  const back = structuredClone(polo); reshape(back, 'square');
  assert.deepEqual(back.layers, d.layers);
  const [again] = (await decodeDesigns(await encodeDesigns([d]))).designs;
  assert.equal((again.layers[0] as TextLayer).align, 'left');
  const odd = structuredClone(d); (odd.layers[0] as { align?: string }).align = 'justo';
  assert.equal('align' in (await decodeDesigns(await encodeDesigns([odd]))).designs[0].layers[0], false);
  assert.equal(((await readCopy(packCopy({ designs: [d], photos: new Map(), library: [], settings: {} }))).designs[0].layers[0] as TextLayer).align, 'left');
  const cut = { ...d, bg: { ...d.bg, kind: 'none' as const } };
  const box = (x: Design) => separate(x, (w, h) => createCanvas(w, h) as unknown as HTMLCanvasElement, none).flatMap((i) => i.paths.flat()).map(([px]) => px);
  const a = box(cut), c = box({ ...cut, layers: [{ ...l, text: 'ANA MARÍA' }] });
  near(Math.min(...a), Math.min(...c), 0.3, 'el corte empieza en el mismo margen');
});

test('con marco, un texto sobre la banda sigue encima aunque su ancla caiga adentro', () => {
  const f = { ...newFrame('encaje'), width: 7 }, d = { ...on(), frame: f }, l = txt({ text: 'HI', y: 22, size: 4 });
  const is = onFrame(d)(l);
  alinear(l, 'left'); assert.equal(onFrame(d)(l), is);
  alinear(l, 'right'); assert.equal(onFrame(d)(l), is);
});

test('en un proyecto, alinear el texto común alinea el de las demás piezas sin que salte', () => {
  const a = on(txt({ link: 'n', x: 4 })), b = on({ ...txt({ link: 'n', x: -9, y: 14 }) });
  const before = ink(b), was = structuredClone(a);
  alinear(a.layers[0] as TextLayer, 'left');
  spread(was, a, [b]);
  assert.equal((b.layers[0] as TextLayer).align, 'left');
  near(ink(b).l, before.l); near(ink(b).r, before.r);
});
