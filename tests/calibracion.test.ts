// Calibración: el cálculo, las hojas de prueba y la lectura de una foto simulada (perspectiva, lente, sombra y ruido).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCanvas } from '@napi-rs/canvas';
import {
  CRICUT, IDENTITY, NONE, SHEET, after, at, clean, cutMatrix, fitted, isIdentity, matrixOf, measured, neutral, readFit, sheetMatrix, spills,
  type Fit, type Matrix, type Point,
} from '../src/lib/calibracion/ajuste';
import { RING, SHEETS, drawTest, ringsOf, sheetNamed, squareSvg, testCutSvg, type Sheet } from '../src/lib/calibracion/hoja';
import { grayOf, readPhoto, type Gray } from '../src/lib/calibracion/foto';

const near = (a: number, b: number, tol: number, what = '') => assert.ok(Math.abs(a - b) <= tol, `${what} ${a} ≠ ${b} (±${tol})`);
const inverse = ([a, b, c, d, e, f]: Matrix): Matrix => {
  const k = a * d - b * c, [p, q, r, s] = [d / k, -b / k, -c / k, a / k];
  return [p, q, r, s, -(p * e + r * f), -(q * e + s * f)];
};

test('sin calibrar no se toca nada', () => {
  assert.ok(isIdentity(sheetMatrix(NONE)));
  assert.equal(matrixOf(neutral(CRICUT), CRICUT), IDENTITY);
});

test('los cinco números van y vuelven', () => {
  const fit: Fit = { dx: 1.4, dy: -2.1, wide: 155.2, tall: 240.1, turn: 0.6 };
  const back = readFit(matrixOf(fit, SHEET), SHEET);
  for (const k of ['dx', 'dy', 'wide', 'tall', 'turn'] as const) near(back[k], fit[k], 0.011, k);
});

// Una impresora que achica al 97 % y corre la hoja, y una Cricut que corta con su propio cero
const printer: Matrix = [0.97, 0, 0, 0.97, 3.15 + 1.1, 4.45 - 0.8];
const cricut: Matrix = [0.99998, 0.0061, -0.0061, 0.99998, -0.7, 1.2];
/** Dónde cae cada hueco, leído en las medidas de la hoja impresa. */
const holesOn = (s: Sheet, drawn: Matrix, cut: Matrix) => ringsOf(s).map((from) => ({ from, to: at(inverse(after(printer, drawn)), at(after(cricut, cut), from)) }));

test('con lo medido, lo impreso cae sobre el corte en toda la hoja', () => {
  const { fit, error } = measured(holesOn(sheetNamed('hoja'), IDENTITY, IDENTITY), SHEET);
  assert.ok(error < 1e-6);
  const fix = matrixOf(fit, SHEET);
  for (const p of [[7.5, 5], [202, 5], [105, 148], [7.5, 290], [202, 290]] as Point[]) {
    const [x, y] = at(after(printer, fix), p), [u, v] = at(cricut, p);
    near(Math.hypot(x - u, y - v), 0, 0.05, `en ${p}`);
  }
});

test('una segunda prueba, ya corregida, se suma a la primera', () => {
  const old: Fit = { ...neutral(SHEET), dx: 1, dy: 1, wide: 154 };
  const cut = cutMatrix({ wide: 98, tall: 99 });
  const drawn = after(matrixOf(old, SHEET), cut);
  const { fit } = measured(holesOn(sheetNamed('hoja-corregida'), drawn, cut), SHEET, drawn, cut);
  const fix = after(matrixOf(fit, SHEET), cut);
  for (const p of [[7.5, 5], [200, 280]] as Point[]) {
    const [x, y] = at(after(printer, fix), p), [u, v] = at(after(cricut, cut), p);
    near(Math.hypot(x - u, y - v), 0, 0.05, `en ${p}`);
  }
});

test('lo que llega de fuera queda completo y dentro de límites', () => {
  assert.deepEqual(clean(null), NONE);
  const c = clean({ sheet: { dx: 900, dy: Number.NaN, wide: 10 } as Fit, date: '<b>' });
  assert.deepEqual(c.sheet, { dx: 20, dy: 0, wide: 160 - 19.2, tall: 247, turn: 0 });
  assert.equal(c.date, undefined);
  assert.ok(!spills(IDENTITY, [210, 297]) && spills([1, 0, 0, 1, 8, 0], [210, 297]));
  assert.throws(() => fitted([{ from: [0, 0], to: [0, 0] }]));
});

test('archivos de corte de prueba: cinco huecos, la esquina de siempre y el cuadrado de 100 mm', () => {
  const svg = testCutSvg(sheetNamed('hoja'), IDENTITY);
  assert.equal(svg.match(/<circle/g)!.length, 5);
  assert.ok(svg.includes('<rect x="7.5" y="5"') && !svg.includes('transform'));
  assert.ok(testCutSvg(sheetNamed('hoja'), cutMatrix({ wide: 98, tall: 98 })).includes('matrix('));
  assert.ok(squareSvg().includes('width="100mm"'));
  for (const s of SHEETS) for (const [i, a] of ringsOf(s).entries()) {
    assert.ok(a.every((v, k) => v - RING.outer / 2 >= 5 && v + RING.outer / 2 <= s.size[k] - 5), `${s.id}: aro dentro del papel`);
    for (const b of ringsOf(s).slice(i + 1)) assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > RING.outer + 3, `${s.id}: aros separados`);
  }
});

// ── Foto simulada ──
interface Shot { turn: number; tilt: number; table: number; lens: number; shade: number; noise: number; px: number }
/** Papel impreso y cortado en mm → foto: se recorre cada píxel hacia atrás, como una cámara. */
function shoot(s: Sheet, holes: Point[], shot: Shot): Gray {
  const k = 8, [pw, ph] = s.size, c = createCanvas(pw * k, ph * k), ctx = c.getContext('2d') as unknown as CanvasRenderingContext2D;
  ctx.scale(k, k);
  drawTest(ctx, s, IDENTITY, 'prueba');
  ctx.fillStyle = `rgb(${shot.table},${shot.table},${shot.table})`;
  for (const [x, y] of holes) { ctx.beginPath(); ctx.arc(x, y, RING.hole / 2, 0, Math.PI * 2); ctx.fill(); }
  const paper = grayOf(ctx.getImageData(0, 0, c.width, c.height));
  const w = shot.px, h = Math.round(w * 1.33), out = new Uint8Array(w * h);
  const far = 420, focal = (w / (pw * 1.75)) * far, t = (shot.turn * Math.PI) / 180, tilt = (shot.tilt * Math.PI) / 180;
  let seed = 7;
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
    let x = (u + 0.5 - w / 2) / focal, y = (v + 0.5 - h / 2) / focal;
    const bend = 1 + shot.lens * (x * x + y * y); x *= bend; y *= bend;
    // plano inclinado alrededor del eje x, luego girado
    const z = far / (Math.cos(tilt) - y * Math.sin(tilt)), gx = x * z, gy = (y * z) * Math.cos(tilt) + (z - far) * Math.sin(tilt);
    const mx = gx * Math.cos(t) + gy * Math.sin(t) + pw / 2, my = -gx * Math.sin(t) + gy * Math.cos(t) + ph / 2;
    seed = (seed * 16807) % 2147483647;
    const grain = (seed / 2147483647 - 0.5) * shot.noise;
    const i = Math.floor(mx * k), j = Math.floor(my * k);
    const base = i < 0 || j < 0 || i >= paper.w || j >= paper.h ? shot.table : 18 + paper.at[j * paper.w + i] * 0.84;
    out[v * w + u] = Math.max(0, Math.min(255, base * (1 - shot.shade * (u / w)) + grain));
  }
  return { w, h, at: out };
}

const CASES: [string, Shot][] = [
  ['de frente', { turn: 0, tilt: 0, table: 40, lens: 0, shade: 0, noise: 4, px: 1800 }],
  ['girada 90°, inclinada y con sombra', { turn: 88, tilt: 16, table: 60, lens: 0.04, shade: 0.45, noise: 14, px: 2400 }],
  ['de cabeza, sobre una mesa gris', { turn: 183, tilt: -12, table: 120, lens: -0.05, shade: 0.2, noise: 10, px: 2400 }],
];
for (const [name, shot] of CASES) test(`foto ${name}: encuentra la hoja y mide con 0,15 mm`, () => {
  for (const id of ['hoja', 'cricut-corregida'] as const) {
    const s = sheetNamed(id), truth = holesOn(s, IDENTITY, IDENTITY);
    const holes = id === 'hoja' ? truth.map((p) => p.to) : ringsOf(s).map(([x, y]): Point => [x + 0.8, y - 0.6]);
    const r = readPhoto(shoot(s, holes, shot), SHEETS);
    assert.ok(r.ok, `${id}: ${JSON.stringify(r.ok || [r.why, r.found])}`);
    assert.equal(r.sheet.id, id);
    r.pairs.forEach((p, i) => near(Math.hypot(p.to[0] - holes[i][0], p.to[1] - holes[i][1]), 0, 0.15, `${id} aro ${i}`));
  }
});

test('una hoja sin cortar y una foto de otra cosa se reconocen como tales', () => {
  const s = sheetNamed('hoja'), shot = CASES[0][1];
  assert.deepEqual(readPhoto(shoot(s, [], shot), SHEETS), { ok: false, why: 'sin-huecos', found: 0 });
  const blank = readPhoto({ w: 900, h: 1200, at: new Uint8Array(900 * 1200).fill(180) }, SHEETS);
  assert.ok(!blank.ok && blank.why === 'sin-aros');
});

test('la hoja se dibuja corrida y a escala; el corte solo cambia de tamaño', async () => {
  const { drawSheet, cutSvg } = await import('../src/lib/botones/sheet');
  const { cutSvg: productSvg } = await import('../src/lib/corte/svg');
  const { SHAPES } = await import('../src/lib/botones/config');
  const k = 8, shape = SHAPES.round, stamp = { shape, paint: (ctx: CanvasRenderingContext2D, s: number) => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, shape.side * s, shape.side * s); } };
  const box = async (fix: Matrix) => {
    const c = createCanvas(210 * k, 297 * k), ctx = c.getContext('2d') as unknown as CanvasRenderingContext2D;
    await drawSheet(ctx, [stamp], k, { cut: false, tone: false, fold: false, safe: false }, fix);
    const g = grayOf(ctx.getImageData(0, 0, c.width, c.height)), xs: number[] = [], ys: number[] = [];
    g.at.forEach((v, i) => { if (v < 128) { xs.push(i % g.w); ys.push(Math.floor(i / g.w)); } });
    const edge = (v: number[]) => v.reduce(([a, b], n) => [Math.min(a, n), Math.max(b, n + 1)], [Infinity, 0]).map((n) => n / k);
    return [...edge(xs), ...edge(ys)];
  };
  const expect = (found: number[], want: number[]) => found.forEach((v, i) => near(v, want[i], 0.2));
  expect(await box(IDENTITY), [7.5, 76.5, 5, 74]);
  const fix = matrixOf({ dx: 2, dy: -1, wide: 155.2, tall: 247, turn: 0 }, SHEET), [x0, y0] = at(fix, [7.5, 5]), [x1, y1] = at(fix, [76.5, 74]);
  expect(await box(fix), [x0, x1, y0, y1]);
  assert.ok(!cutSvg([stamp]).includes('transform'));
  const square = productSvg([{ color: '#000', name: 'x', paths: [[[0, 0], [100, 0], [100, 100], [0, 100]]] }], [100, 100], { title: 'x', scale: [100 / 98, 1] });
  assert.ok(square.includes('width="102.04mm" height="100mm"') && square.includes('L102.04 0L102.04 100'));
});
