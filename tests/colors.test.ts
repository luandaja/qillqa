// Paletas y recolor: cada paleta está bien armada y aplicarla deja solo colores de la paleta, sin perder contraste.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PALETTES, PALETTE_GROUPS } from '../src/lib/botones/palettes';
import { VARIANTS, colorsOf, luminance, recolor } from '../src/lib/botones/recolor';
import { newDesign, newShape, newText } from '../src/lib/botones/model';
import { FRAMES, newFrame, frameWindow, frameWidth, type FrameId } from '../src/lib/botones/frames';
import { SHAPES, type ShapeId } from '../src/lib/botones/config';
import { framesFit } from '../src/lib/botones/frames';

test('paletas: 5 colores de oscuro a claro, ids únicos y grupo conocido', () => {
  assert.ok(PALETTES.length >= 30);
  assert.equal(new Set(PALETTES.map((p) => p.id)).size, PALETTES.length);
  for (const p of PALETTES) {
    assert.equal(p.colors.length, 5, p.id);
    assert.ok(PALETTE_GROUPS.includes(p.group), p.id);
    const lum = p.colors.map(luminance);
    assert.ok(lum[0] <= Math.min(...lum.slice(1)) && lum[4] >= Math.max(...lum.slice(0, 4)), `${p.id}: extremos`);
  }
});

function sample() {
  const d = newDesign('round');
  d.bg = { ...d.bg, kind: 'gradient', a: '#b3124c', b: '#f6dbe3' };
  d.layers = [Object.assign(newText('Hola'), { color: '#18211d' }), Object.assign(newShape('circle'), { fill: '#f4cc2e' })];
  d.frame = newFrame('liso', { a: '#25594b', b: '#ffffff' });
  return d;
}
const norm = (c: string) => c.toLowerCase();

test('recolor deja solo colores de la paleta, en todas sus variantes', () => {
  for (const p of PALETTES.slice(0, 10)) for (let v = 0; v < VARIANTS; v++) {
    const d = recolor(sample(), p.colors, v);
    const pal = new Set(p.colors.map(norm));
    for (const c of colorsOf(d)) assert.ok(pal.has(norm(c)), `${p.id} v${v}: ${c} no es de la paleta`);
  }
});

test('el texto oscuro sigue oscuro y la variante 1 lo invierte', () => {
  const p = PALETTES[0];
  const t0 = recolor(sample(), p.colors, 0).layers[0];
  const t1 = recolor(sample(), p.colors, 1).layers[0];
  assert.ok(t0.type === 'text' && norm(t0.color) === norm(p.colors[0]));
  assert.ok(t1.type === 'text' && norm(t1.color) === norm(p.colors[4]));
});

test('el degradado y el marco no quedan de un solo color', () => {
  for (const p of PALETTES) for (let v = 0; v < VARIANTS; v++) {
    const d = recolor(sample(), p.colors, v);
    assert.notEqual(norm(d.bg.a), norm(d.bg.b), `${p.id} v${v}: fondo`);
    assert.notEqual(norm(d.frame!.a), norm(d.frame!.b), `${p.id} v${v}: marco`);
  }
});

test('cada marco deja una ventana dentro de la cara en cada forma que lo lleva (el corazón no lleva)', () => {
  for (const id of Object.keys(FRAMES) as FrameId[]) for (const shape of (Object.keys(SHAPES) as ShapeId[]).filter(framesFit)) {
    const fr = newFrame(id);
    const w = frameWidth(shape, fr);
    const win = frameWindow(shape, fr);
    assert.ok(w > 0 && w < SHAPES[shape].face / 2, `${id} ${shape}: ancho ${w}`);
    assert.ok(win.r > 0 && win.r < SHAPES[shape].face / 2, `${id} ${shape}: ventana ${win.r}`);
  }
  assert.equal(frameWidth('heart', newFrame('liso')), 0);
});

test('en 37 y 25 mm el marco es el de 58 a escala', () => {
  for (const id of Object.keys(FRAMES) as FrameId[]) for (const s of ['round37', 'round25'] as const) {
    const fr = newFrame(id), k = SHAPES[s].face / SHAPES.round.face;
    assert.ok(Math.abs(frameWidth(s, fr) - frameWidth('round', fr) * k) < 1e-9, `${id} ${s}`);
    assert.ok(Math.abs(frameWindow(s, fr).r - frameWindow('round', fr).r * k) < 1e-9, `${id} ${s}: ventana`);
  }
});
