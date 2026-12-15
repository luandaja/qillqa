// El calendario: fechas que se mueven cada año y el orden de «Proyectos».
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { byDate, dayLabel, nextOf, waitLabel } from '../src/lib/proyectos/fechas';
import { OCCASIONS } from '../src/lib/proyectos/ocasiones';

const at = (o: string, y: number, m: number, d: number) => dayLabel(nextOf(o, new Date(y, m - 1, d))!.date);

test('fechas que cambian cada año', () => {
  assert.equal(at('Día de la Madre', 2027, 1, 1), '9 may');
  assert.equal(at('Día del Padre', 2027, 1, 1), '20 jun');
  assert.equal(at('Día del Niño', 2027, 1, 1), '15 ago');
  // Pascua: 28 de marzo de 2027 y 16 de abril de 2028
  assert.equal(at('Carnaval', 2027, 1, 1), '7 feb');
  assert.equal(at('Carnaval', 2028, 1, 1), '27 feb');
  // en 2026 Comadres fue el jueves 12 de febrero y el domingo central, el 15
  assert.equal(at('Carnaval', 2026, 1, 1), '15 feb');
  assert.equal(at('Compadres y comadres', 2026, 1, 1), '5 feb');
  assert.equal(at('Compadres y comadres', 2026, 2, 6), '12 feb');
  assert.equal(at('Corpus Christi', 2026, 1, 1), '4 jun');
  assert.equal(at('Corpus Christi', 2027, 1, 1), '27 may');
  assert.equal(at('Programadores', 2027, 1, 1), '13 sep');
  assert.equal(at('Programadores', 2028, 1, 1), '12 sep');
});

test('el mismo día cuenta; al siguiente ya es el otro año', () => {
  assert.equal(nextOf('Navidad', new Date(2026, 11, 25, 23))!.days, 0);
  assert.equal(nextOf('Navidad', new Date(2026, 11, 26))!.days, 364);
  assert.equal(nextOf('Cumpleaños', new Date(2026, 11, 26)), undefined);
  assert.deepEqual([0, 1, 10, 61].map(waitLabel), ['hoy', 'mañana', 'en 10 días', 'en 2 meses']);
});

test('se ordenan por la que viene primero y las sin fecha van al final, en su orden', () => {
  const list = byDate(OCCASIONS, (o) => o, new Date(2026, 11, 15));
  assert.deepEqual(list.slice(0, 5), ['Navidad', 'Año Nuevo', 'Compadres y comadres', 'Carnaval', 'San Valentín']);
  assert.deepEqual(list.slice(-7), OCCASIONS.slice(-7));
  assert.equal(byDate(OCCASIONS, (o) => o, new Date(2027, 5, 1))[0], 'Día del Padre');
});
