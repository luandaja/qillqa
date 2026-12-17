// La letra en degradado: como el de las figuras, de arriba abajo, con todo lo demás que ya sabe hacer un texto.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hex } from '../src/lib/botones/color';
import { newDesign, newText, paint, type Design, type Sources, type TextLayer } from '../src/lib/botones/model';
import { colorsOf, recolor } from '../src/lib/botones/recolor';
import { keepReadable } from '../src/lib/botones/reshape';
import { decodeDesigns, encodeDesigns } from '../src/lib/botones/share';
import { packCopy, readCopy } from '../src/lib/botones/respaldo';
import { flatten } from '../src/lib/corte/tintas';
import { review } from '../src/lib/productos/revision';
import '../tools/engine-node';
import { createCanvas } from '@napi-rs/canvas';

const none: Sources = { image: () => undefined, photo: () => undefined };
const K = 8, UP = '#ff9a0a', DOWN = '#ff1590';
const letter = (more: Partial<TextLayer> = {}): TextLayer => ({ ...newText('MAMA'), font: 'Anton', size: 18, color: UP, fill2: DOWN, gradient: true, outline: 0, shadow: 0, ...more });
const with_ = (...layers: TextLayer[]): Design => ({ ...newDesign('square'), bg: { ...newDesign('square').bg, kind: 'none' }, layers });
function pixels(d: Design) {
  const c = createCanvas(80 * K, 80 * K), ctx = c.getContext('2d') as unknown as CanvasRenderingContext2D;
  paint(ctx, d, K, none);
  return { w: c.width, data: ctx.getImageData(0, 0, c.width, c.height).data };
}
/** El color medio de cada fila con tinta llena, de arriba abajo. */
function rows(d: Design) {
  const { w, data } = pixels(d), out: number[][] = [];
  for (let y = 0; y < data.length / 4 / w; y++) {
    const sum = [0, 0, 0]; let n = 0;
    for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (data[i + 3] === 255) { n++; for (let j = 0; j < 3; j++) sum[j] += data[i + j]; } }
    if (n > 4) out.push(sum.map((v) => v / n));
  }
  return out;
}
const close = (a: number[], b: string, tol: number, say: string) => assert.ok(hex(b).every((v, i) => Math.abs(v - a[i]) <= tol), `${say}: ${a.map(Math.round)} no es ${hex(b)}`);

test('empieza en un color donde empieza la letra y termina en el otro donde termina, también en dos renglones y achicada', () => {
  for (const [say, l] of Object.entries({ derecho: letter(), renglones: letter({ text: 'MAMA\nMAMA', size: 12 }), tope: letter({ maxW: 14 }), izquierda: letter({ align: 'left', x: -20 }) })) {
    const r = rows(with_(l));
    close(r[0], UP, 14, `${say}, arriba`); close(r.at(-1)!, DOWN, 14, `${say}, abajo`);
    assert.ok(r.every((v, i) => !i || v[2] >= r[i - 1][2] - 2), `${say}: cambia parejo, sin volver a empezar`);
  }
});
test('girado va con la letra, y en curva cada letra lo lleva derecho', () => {
  const r = rows(with_(letter({ rot: 180 })));
  close(r[0], DOWN, 14, 'de cabeza, arriba');
  const { w, data } = pixels(with_(letter({ text: 'HHHHH', curve: 100, size: 9 })));
  const seen = new Set<string>();
  for (let i = 0; i < w * w; i++) if (data[i * 4 + 3] === 255) seen.add(data[i * 4 + 2] < 40 ? 'arriba' : data[i * 4 + 2] > 115 ? 'abajo' : 'medio');
  assert.equal(seen.size, 3);
});
test('la sombra y el contorno siguen lisos; sin degradado se pinta como siempre', () => {
  const edge = rows(with_(letter({ outline: 1, outlineColor: '#00ff00' })));
  close(edge[0], '#00ff00', 2, 'contorno');
  const { gradient: _, fill2: __, ...plain } = letter();
  assert.deepEqual(pixels(with_(plain)).data, pixels(with_(letter({ gradient: false }))).data);
  assert.ok(!('gradient' in newText()) && !('fill2' in newText()), 'un texto nuevo no trae nada de más');
});
test('la paleta alcanza los dos colores, y lo apagado no cuenta', () => {
  assert.deepEqual(colorsOf(with_(letter())).sort(), [DOWN, UP].sort());
  assert.deepEqual(colorsOf(with_(letter({ gradient: false }))), [UP]);
  const d = recolor(with_(letter()), ['#101010', '#f0f0f0']), l = d.layers[0] as TextLayer;
  assert.deepEqual([l.color, l.fill2].sort(), ['#101010', '#f0f0f0']);
});
test('se comparte y se respalda; lo que no es un color se quita', async () => {
  const send = async (l: TextLayer) => (await decodeDesigns(await encodeDesigns([with_(l)]))).designs[0].layers[0] as TextLayer;
  const back = await send(letter());
  assert.deepEqual([back.gradient, back.color, back.fill2], [true, UP, DOWN]);
  assert.ok(/^#[0-9a-f]{6}$/.test((await send(letter({ fill2: 'url(x)' }))).fill2!));
  assert.ok(!('gradient' in (await send(newText('hola')))));
  const copy = async (l: TextLayer) => (await readCopy(packCopy({ designs: [with_(l)], photos: new Map(), library: [], settings: {} } as never))).designs[0].layers[0] as TextLayer;
  assert.deepEqual([(await copy(letter())).gradient, (await copy(letter())).fill2], [true, DOWN]);
  assert.equal((await copy(letter({ fill2: 'rojo' }))).fill2, undefined);
  assert.equal((await copy(letter({ gradient: 'sí' as never }))).gradient, undefined);
});
test('en vinil sale de un color y la revisión lo avisa, como con una figura', () => {
  const d: Design = { ...newDesign('polo:m:frente'), tech: 'textil', layers: [letter({ size: 60 })] };
  assert.ok(review(d, (l) => l, () => 1).some((i) => /degradado/.test(i.text)));
  assert.deepEqual(colorsOf(flatten(d)), [UP]);
});
test('sobre un fondo parecido a uno solo de sus colores se queda; si se pierden los dos, pasa a una tinta lisa', () => {
  const on = (a: string, l: TextLayer) => { const d = { ...with_(l), bg: { ...newDesign('square').bg, kind: 'solid' as const, a } }; keepReadable(d); return d.layers[0] as TextLayer; };
  assert.deepEqual([on(UP, letter()).gradient, on(UP, letter()).color], [true, UP]);
  const lost = on('#ffffff', letter({ color: '#fdfdfd', fill2: '#f4f4f4' }));
  assert.ok(!lost.gradient && lost.color !== '#fdfdfd');
});
