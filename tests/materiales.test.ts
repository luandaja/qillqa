// «Lo que necesitas»: largos de vinil, juegos, hojas y mensaje.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newDesign, type Design } from '../src/lib/botones/model';
import { isMagnet, messageOf, needsOf, rollLength, type Box, type Measured } from '../src/lib/productos/materiales';

const many = (n: number, b: Box) => Array.from({ length: n }, () => b);
const piece = (shape: Design['shape'], over: Partial<Design> = {}, inks: [string, Box][] = [], art: Box = inks[0]?.[1] ?? [0, 0]): Measured =>
  ({ design: { ...newDesign(shape), ...over }, inks: inks.map(([name, box]) => ({ name, box })), art });
const textOf = (ms: Measured[]) => needsOf(ms, 30).buy.flatMap((g) => g.lines.map((l) => l.text));

test('largo de rollo: filas, piezas giradas y lo que no entra', () => {
  // 6 espaldas de 200 × 150: de a una por fila en 30 (6 × 160 + 10 = 970 mm, +10 %); giradas entran 3 en 50 (430 mm, +10 %)
  assert.deepEqual(rollLength(many(6, [200, 150]), 30), { cm: 110, split: false });
  assert.deepEqual(rollLength(many(6, [200, 150]), 50), { cm: 50, split: false });
  assert.deepEqual(rollLength(many(12, [90, 45]), 30), { cm: 30, split: false });
  assert.equal(rollLength([[600, 80]], 30).split, true);
  // medidas distintas comparten fila
  assert.equal(rollLength([[200, 100], [60, 90]], 30).cm, rollLength([[200, 100]], 30).cm);
});

test('un set: suma por color y por medida, sin contar lo que está en 0', () => {
  const list = textOf([
    piece('polo:m:frente', { qty: 2 }, [['blanco', [200, 100]], ['rojo', [80, 60]]]),
    piece('polo:m:frente', { qty: 1 }, [['blanco 2', [200, 100]]]),
    piece('polo:m:frente', { qty: 0 }, [['azul', [200, 100]]]),
    piece('round', { qty: 20, name: 'Recuerdo · Imán' }),
    piece('round', { qty: 5 }),
  ]);
  assert.ok(list.some((t) => /^3 polos, talla M, /.test(t)), list.join('\n'));
  assert.ok(list.includes('Blanco: ≈ 40 cm de largo') && list.includes('Rojo: ≈ 10 cm de largo') && !list.some((t) => t.startsWith('Azul')));
  assert.ok(list.includes('20 juegos para imán de 58 mm') && list.includes('5 juegos para botón de 58 mm'));
  assert.ok(list.includes('Papel A4 de 100 a 120 g: 4 hojas (5 si imprimes desde Design Space)'));
});

test('cada técnica pide lo suyo', () => {
  const car = needsOf([piece('auto:coolray:banda', {}, [['blanco', [560, 80]]])], 30), keys = car.buy.flatMap((g) => g.lines.map((l) => l.key));
  assert.deepEqual(keys, ['exterior:blanco', 'cinta', 'alcohol', 'cinta-pintor']);
  const print = needsOf([piece('polo:m:frente', { tech: 'impreso', qty: 2 }, [], [251, 300])], 30);
  assert.ok(print.buy.some((g) => g.lines.some((l) => l.text === '2 impresiones DTF de 26 × 30 cm')));
  assert.deepEqual(needsOf([piece('round', { qty: 0 })], 30), { buy: [], tools: [] });
});

test('imán o alfiler: lo elegido manda; si no, el nombre', () => {
  const d = newDesign('round');
  assert.ok(!isMagnet(d) && isMagnet({ ...d, name: 'Te quiero · Imán' }) && isMagnet({ ...d, name: 'Imanes' }) && !isMagnet({ ...d, name: 'Animándote' }));
  assert.ok(!isMagnet({ ...d, name: 'Imán', back: 'alfiler' }));
  assert.equal(messageOf('Boda', [{ key: 'a', text: 'Papel' }]), 'Para «Boda» me falta:\n- Papel');
});
