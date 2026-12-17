// Grupos del editor: lo guardado se lee sin romperse, las piezas quedan donde se sueltan y el imán las pega donde se espera.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, settingsInto } from '../src/lib/botones/respaldo';
import {
  acomodar, alLado, caja, centrar, claveDe, colorDe, enLectura, escribirGrupos, imantar, leerGrupos, nombreLibre, superficie, zonaUtil,
  type Grupo, type Medida,
} from '../src/lib/botones/grupos';

const grupo = (o: Partial<Grupo> = {}): Grupo => ({
  id: 'g1', name: 'Refri de viajes', iman: { on: true, gap: 2 }, fondo: { kind: 'tapete' }, updated: 1,
  items: [1, 2, 3, 4].map((i) => ({ kind: 'diseno', design: `d${i}`, x: 0, y: 0 })), ...o,
});
const cuatro: Medida[] = [[50, 50], [50, 50], [50, 50], [50, 50]];

test('lo guardado vuelve igual y lo raro se deja fuera', () => {
  const g = grupo({ items: [{ kind: 'diseno', design: 'd1', x: 3, y: 4 }, { kind: 'foto', photo: 'f1', w: 100, x: 0, y: 0 }] });
  assert.deepEqual(leerGrupos(JSON.parse(escribirGrupos([g]))), [g]);
  const raro = leerGrupos({ grupos: [g, null, { id: 'x y' }, { id: 'g2', items: [{ design: 'd9', x: 'a' }, { kind: 'otro', design: 'd8' }], iman: { on: 'si', gap: 99 }, fondo: { kind: 'luna', color: 'rojo' } }] });
  assert.equal(raro.length, 2);
  // sin kind: de cuando solo había diseños; lo que no es número queda en 0
  assert.deepEqual(raro[1].items, [{ kind: 'diseno', design: 'd9', x: 0, y: 0 }]);
  assert.deepEqual(raro[1].iman, { on: true, gap: 30 });
  assert.deepEqual(raro[1].fondo, { kind: 'tapete' });
  assert.equal(raro[1].name, 'Grupo');
  assert.equal(raro[1].legado, undefined);
  // la medida propia se guarda acotada (de 5 cm a 3 m); en el tapete no hay medida
  const medida = leerGrupos([{ id: 'g', iman: {}, fondo: { kind: 'cuadro', w: 9999, h: 12.3 } }, { id: 'h', iman: {}, fondo: { kind: 'tapete', w: 300, h: 300 } }]);
  assert.deepEqual(medida[0].fondo, { kind: 'cuadro', w: 3000, h: 50 });
  assert.deepEqual(medida[1].fondo, { kind: 'tapete' });
  assert.deepEqual(leerGrupos('nada'), []);
  assert.deepEqual(leerGrupos(undefined), []);
});

test('un grupo de la versión con órdenes se acomoda una vez; uno «libre» se centra', () => {
  const viejo = (layout: string) => leerGrupos([{ id: 'g', layout, fondo: { kind: 'refri' }, items: [{ kind: 'diseno', design: 'd1', x: 10, y: 20 }] }])[0];
  assert.equal(viejo('rompecabezas').legado, 'acomodar');
  assert.equal(viejo('cuadricula').legado, 'acomodar');
  assert.equal(viejo('libre').legado, 'centrar');
  assert.deepEqual(viejo('fila').iman, { on: true, gap: 2 });
  // vacío no hay nada que acomodar
  assert.equal(leerGrupos([{ id: 'g', layout: 'fila', items: [] }])[0].legado, undefined);
  // centrar: el conjunto queda alrededor del mm 0, sin cambiar las distancias entre ellas
  const c = centrar([{ x: 0, y: 0, w: 50, h: 50 }, { x: 60, y: 0, w: 50, h: 50 }]);
  assert.deepEqual(c.map((b) => [b.x, b.y]), [[-55, -25], [5, -25]]);
});

test('acomodar: filas parejas a la separación, centradas, del ancho de la superficie', () => {
  const c = acomodar(cuatro, 2);
  // sin superficie: un cuadrado de 2 × 2
  assert.deepEqual(c.map((b) => [b.x, b.y]), [[-51, -51], [1, -51], [-51, 1], [1, 1]]);
  assert.deepEqual(caja(c), { x: -51, y: -51, w: 102, h: 102 });
  // juntas (0 mm) y en una laptop: caben las cuatro en una fila
  const l = acomodar(cuatro, 0, zonaUtil('laptop')!.w);
  assert.deepEqual(l.map((b) => b.y), [-25, -25, -25, -25]);
  assert.deepEqual(l.map((b) => b.x), [-100, -50, 0, 50]);
  // una más alta: la fila toma su alto y las demás van centradas en él
  const m = acomodar([[50, 50], [30, 80]], 0, 200);
  assert.equal(m[0].y, -25);
  assert.equal(m[1].y, -40);
  assert.deepEqual(acomodar([], 2), []);
});

test('la superficie va centrada en el mm 0; el cuadro tiene marco', () => {
  assert.deepEqual(superficie('laptop'), { x: -152, y: -106, w: 304, h: 212 });
  assert.equal(superficie('tapete'), undefined);
  assert.deepEqual(zonaUtil('cuadro'), { x: -176, y: -126, w: 352, h: 252 });
  assert.deepEqual(zonaUtil('refri'), superficie('refri'));
  // con medida propia: la del grupo, centrada igual; el marco del cuadro no cambia
  assert.deepEqual(superficie({ kind: 'laptop', w: 356, h: 248 }), { x: -178, y: -124, w: 356, h: 248 });
  assert.deepEqual(zonaUtil({ kind: 'cuadro', w: 600, h: 400 }), { x: -276, y: -176, w: 552, h: 352 });
});

test('el imán pega al lado a la separación, alinea bordes y respeta lo que está lejos', () => {
  const otra = { x: 0, y: 0, w: 50, h: 50 };
  // soltada a 4 mm a la derecha: se pega a 2 mm y queda alineada arriba
  const a = imantar({ x: 54, y: 1.5, w: 30, h: 30 }, [otra], 2, 5);
  assert.deepEqual([a.x, a.y], [52, 0]);
  assert.deepEqual(a.guias.map((g) => g.eje).sort(), ['x', 'y']);
  // juntas (0 mm), debajo
  const b = imantar({ x: 1, y: 52, w: 50, h: 50 }, [otra], 0, 5);
  assert.deepEqual([b.x, b.y], [0, 50]);
  // lejos de todo: donde se soltó, sin guías
  const c = imantar({ x: 200, y: 200, w: 30, h: 30 }, [otra], 2, 5);
  assert.deepEqual([c.x, c.y, c.guias.length], [200, 200, 0]);
  // al borde de la zona, a la separación
  const z = imantar({ x: -149, y: 30, w: 30, h: 30 }, [], 2, 5, superficie('laptop'));
  assert.equal(z.x, -150);
  // sin cruzarse en el otro eje no se pega al lado (sí puede alinearse con su borde)
  const d = imantar({ x: 53, y: 120, w: 30, h: 30 }, [otra], 2, 2);
  assert.equal(d.x, 53);
});

test('las nuevas entran a la derecha; la primera al centro; se leen de arriba abajo', () => {
  assert.deepEqual(alLado([], [50, 30]), { x: -25, y: -15 });
  assert.deepEqual(alLado([{ x: -25, y: -25, w: 50, h: 50 }], [30, 30], 2), { x: 27, y: -25 });
  const cajas = [{ x: 60, y: 0, w: 50, h: 50 }, { x: 0, y: 0, w: 50, h: 50 }, { x: 0, y: 60, w: 50, h: 50 }];
  assert.deepEqual(enLectura(cajas), [1, 0, 2]);
  assert.equal(claveDe({ kind: 'foto', photo: 'f1', w: 100, x: 0, y: 0 }), 'f:f1');
});

test('nombres y colores del fondo', () => {
  assert.equal(nombreLibre('Grupo', []), 'Grupo');
  assert.equal(nombreLibre('Grupo', ['grupo', 'Grupo 2']), 'Grupo 3');
  assert.equal(colorDe(grupo()), undefined);
  assert.equal(colorDe(grupo({ fondo: { kind: 'refri', color: '#c3c8cb' } })), '#c3c8cb');
  // un color que no es de esa superficie: el de siempre
  assert.equal(colorDe(grupo({ fondo: { kind: 'laptop', color: '#000001' } })), '#c4c7ca');
});

test('la copia de todo suma los grupos que faltan, sin pisar los de aquí', () => {
  const here = new Map<string, string>([[GROUPS, escribirGrupos([grupo({ name: 'Mío' })])]]);
  const store = { getItem: (k: string) => here.get(k) ?? null, setItem: (k: string, v: string) => void here.set(k, v) };
  settingsInto(store, { [GROUPS]: escribirGrupos([grupo({ name: 'De la copia' }), grupo({ id: 'g2', name: 'Refri' })]) });
  assert.deepEqual(leerGrupos(JSON.parse(here.get(GROUPS)!)).map((g) => g.name), ['Mío', 'Refri']);
});
