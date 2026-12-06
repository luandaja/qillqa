// Estilos de foto: cada modo pinta con lo que promete y los presets se reconocen al aplicarlos.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FILTER_PRESETS, filterPixels, isPreset, withPreset } from '../src/lib/botones/filters';
import { MODES, newFilter, type Filter } from '../src/lib/botones/model';
import { hex } from '../src/lib/botones/color';

/** Una imagen de w×h píxeles grises (0 = negro, 255 = blanco). */
const gray = (w: number, h: number, v: (x: number, y: number) => number) => {
  const d = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = v(x, y); d[i + 3] = 255; }
  return d;
};
const px = (d: Uint8ClampedArray, i = 0) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]];
const run = (d: Uint8ClampedArray, w: number, h: number, o: Partial<Filter>) => { filterPixels(d, w, h, { ...newFilter(), ...o }); return d; };

test('duotono: negro → sombras y blanco → luces', () => {
  const d = run(gray(2, 1, (x) => (x ? 255 : 0)), 2, 1, { mode: 'duo', dark: '#2e3b7c', light: '#f6a96b' });
  assert.deepEqual(px(d, 0), hex('#2e3b7c'));
  assert.deepEqual(px(d, 1), hex('#f6a96b'));
});

test('tritono: el gris medio toma el color de medios', () => {
  const d = run(gray(1, 1, () => 128), 1, 1, { mode: 'tri', dark: '#000000', mid: '#e5762c', light: '#ffffff' });
  px(d).forEach((v, i) => assert.ok(Math.abs(v - hex('#e5762c')[i]) <= 3));
});

test('esténcil: solo dos tintas, partidas por el corte', () => {
  const d = run(gray(256, 1, (x) => x), 256, 1, { mode: 'stencil', dark: '#25594b', light: '#e2b866', cut: 50 });
  const seen = new Set(Array.from({ length: 256 }, (_, i) => px(d, i).join()));
  assert.deepEqual([...seen].sort(), [hex('#25594b').join(), hex('#e2b866').join()].sort());
  assert.deepEqual(px(d, 100), hex('#25594b'));
  assert.deepEqual(px(d, 160), hex('#e2b866'));
});

test('semitono: lo oscuro lleva más tinta que lo claro', () => {
  const w = 120, h = 40;
  const d = run(gray(w, h, (x) => (x < 60 ? 40 : 220)), w, h, { mode: 'halftone', dark: '#000000', light: '#ffffff', dots: 20 });
  const inkIn = (x0: number, x1: number) => { let n = 0; for (let y = 0; y < h; y++) for (let x = x0; x < x1; x++) if (d[(y * w + x) * 4] === 0) n++; return n; };
  assert.ok(inkIn(0, 60) > inkIn(60, 120) * 3);
});

test('presets: ids únicos, modos conocidos, y se reconocen al aplicarlos', () => {
  assert.equal(new Set(FILTER_PRESETS.map((p) => p.id)).size, FILTER_PRESETS.length);
  const base = { ...newFilter(), bright: 30, sat: -20 };
  for (const p of FILTER_PRESETS) {
    assert.ok(p.f.mode && p.f.mode in MODES, p.id);
    const f = withPreset(base, p);
    assert.ok(isPreset(f, p), p.id);
    assert.equal(FILTER_PRESETS.filter((q) => isPreset(f, q)).length, 1, `${p.id} no se confunde con otro`);
  }
});

test('paleta del botón: la foto toma los colores del diseño, de oscuro a claro', async () => {
  const { paletteInks } = await import('../src/lib/botones/recolor');
  const { newDesign, newImage } = await import('../src/lib/botones/model');
  const d = newDesign();
  d.bg = { ...d.bg, kind: 'solid', a: '#25594b' };
  const photo = newImage('', 40, 1);
  photo.filter = { ...photo.filter, mode: 'duo', dark: '#ff0000', light: '#00ff00' };
  d.layers.push(photo);
  const inks = paletteInks(d, photo.id);
  assert.ok(!inks.includes('#ff0000') && !inks.includes('#00ff00'), 'no cuenta los colores de la propia foto');
  assert.ok(inks.includes('#25594b'));
  assert.ok(inks.length >= 2 && inks.length <= 5);
  const img = run(gray(2, 1, (x) => (x ? 255 : 0)), 2, 1, { mode: 'palette', inks });
  assert.deepEqual(px(img, 0), hex(inks[0]));
  assert.deepEqual(px(img, 1), hex(inks[inks.length - 1]));
});
