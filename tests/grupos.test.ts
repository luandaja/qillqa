// Grupos del editor: lo guardado se lee sin romperse y cada disposición deja las piezas donde se espera.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, settingsInto } from '../src/lib/botones/respaldo';
import { alLado, caja, claveDe, colorDe, disponer, enLectura, escribirGrupos, fijar, leerGrupos, lugarMasCerca, mover, nombreLibre, type Grupo, type Medida } from '../src/lib/botones/grupos';

const grupo = (o: Partial<Grupo> = {}): Grupo => ({
  id: 'g1', name: 'Refri de viajes', layout: 'cuadricula', fondo: { kind: 'tapete' }, updated: 1,
  items: [1, 2, 3, 4].map((i) => ({ kind: 'diseno', design: `d${i}`, x: 0, y: 0 })), ...o,
});
const cuatro: Medida[] = [[50, 50], [50, 50], [50, 50], [50, 50]];

test('lo guardado vuelve igual y lo raro se deja fuera', () => {
  const g = grupo({ items: [{ kind: 'diseno', design: 'd1', x: 3, y: 4 }, { kind: 'foto', photo: 'f1', w: 100, x: 0, y: 0 }] });
  assert.deepEqual(leerGrupos(JSON.parse(escribirGrupos([g]))), [g]);
  const raro = leerGrupos({ grupos: [g, null, { id: 'x y' }, { id: 'g2', items: [{ design: 'd9', x: 'a' }, { kind: 'otro', design: 'd8' }], layout: 'espiral', fondo: { kind: 'luna', color: 'rojo' } }] });
  assert.equal(raro.length, 2);
  // sin kind: de cuando solo había diseños; lo que no es número queda en 0
  assert.deepEqual(raro[1].items, [{ kind: 'diseno', design: 'd9', x: 0, y: 0 }]);
  assert.equal(raro[1].layout, 'cuadricula');
  assert.deepEqual(raro[1].fondo, { kind: 'tapete' });
  assert.equal(raro[1].name, 'Grupo');
  assert.deepEqual(leerGrupos('nada'), []);
  assert.deepEqual(leerGrupos(undefined), []);
});

test('fila: una al lado de otra, centradas en alto', () => {
  const c = disponer(grupo({ layout: 'fila' }), [[50, 50], [30, 30], [60, 80], [50, 50]]);
  assert.deepEqual(c.map((x) => x.x), [0, 56, 92, 158]);
  assert.equal(c[1].y, 25);
  assert.equal(c[2].y, 0);
});

test('cuadrícula: celdas iguales con aire; rompecabezas: juntas', () => {
  const c = disponer(grupo(), cuatro);
  assert.deepEqual(c.map((x) => [x.x, x.y]), [[0, 0], [56, 0], [0, 56], [56, 56]]);
  const r = disponer(grupo({ layout: 'rompecabezas' }), cuatro);
  assert.deepEqual(r.map((x) => [x.x, x.y]), [[0, 0], [50, 0], [0, 50], [50, 50]]);
  assert.deepEqual(caja(r), { x: 0, y: 0, w: 100, h: 100 });
  // cinco: tres columnas
  const cinco = disponer(grupo({ items: [...grupo().items, { kind: 'diseno', design: 'd5', x: 0, y: 0 }] }), [...cuatro, [50, 50]]);
  assert.deepEqual(cinco[3], { x: 0, y: 56, w: 50, h: 50 });
});

test('libre respeta lo guardado; fijar guarda lo que se ve y nada salta', () => {
  const g = grupo({ layout: 'rompecabezas' });
  const antes = disponer(g, cuatro);
  fijar(g, antes);
  g.layout = 'libre';
  assert.deepEqual(disponer(g, cuatro), antes);
  // de libre a un orden: se lee de arriba abajo y de izquierda a derecha
  g.items[0].x = 200; g.items[0].y = 52;
  const { items } = enLectura(g, cuatro);
  assert.deepEqual(items.map((p) => claveDe(p)), ['d:d2', 'd:d3', 'd:d4', 'd:d1']);
});

test('reordenar y soltar en el lugar más cercano', () => {
  assert.deepEqual(mover(['a', 'b', 'c', 'd'], 0, 2), ['b', 'c', 'a', 'd']);
  assert.deepEqual(mover(['a', 'b', 'c'], 2, 0), ['c', 'a', 'b']);
  const c = disponer(grupo(), cuatro);
  assert.equal(lugarMasCerca(c, 80, 85), 3);
  assert.deepEqual(alLado(c), { x: 112, y: 0 });
  assert.deepEqual(alLado([]), { x: 0, y: 0 });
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
