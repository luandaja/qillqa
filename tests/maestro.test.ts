// El máster: lo común cambia en todas las piezas, a su escala; lo propio de cada una y lo que ya era distinto se respeta.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Design, ImageLayer, ShapeLayer, TextLayer } from '../src/lib/botones/model';
import { newShape, uid } from '../src/lib/botones/model';
import { another, matchLook, nameLayer, pieceLabel, scopeOf, setScope, spread } from '../src/lib/proyectos/maestro';
import { openProject, type Project } from '../src/lib/proyectos/proyecto';
import { loadTemplates } from '../tools/load-templates';
import '../tools/engine-node';

const all = await loadTemplates();
const dir = join(import.meta.dirname, '../src/lib/proyectos/colecciones');
const projects: Project[] = (await Promise.all(readdirSync(dir).map(async (f) => ((await import(pathToFileURL(join(dir, f)).href)) as { default: Project[] }).default))).flat();
const opened = (id: string) => openProject(projects.find((p) => p.id === id)!, (t) => all.find((x) => x.id === t));
const named = <T = TextLayer>(d: Design, name: string) => d.layers.find((l) => l.name === name) as T;
/** Cambia la primera pieza y lo lleva a las demás, como al confirmar en el editor. */
function edit(pieces: Design[], change: (d: Design) => void) {
  const was = structuredClone(pieces[0]);
  change(pieces[0]);
  spread(was, pieces[0], pieces.slice(1));
}

test('en un grupo, el nombre y el número son de cada uno y lo demás es del máster', () => {
  const promo = opened('fiesta-grupo-promo');
  for (const d of promo) {
    assert.equal(scopeOf(named(d, 'Nombre')), 'own');
    assert.equal(scopeOf(named(d, 'Número')), 'own');
    assert.ok(d.layers.some((l) => scopeOf(l) === 'master'));
  }
  assert.deepEqual(promo.map(pieceLabel).slice(1), ['DIEGO', 'VALENTINA', 'MAXIMILIANO']);
});

test('cambiar el máster cambia en todas, cada una a su escala; lo propio no pasa', () => {
  const pieces = opened('fiesta-grupo-promo');
  const common = pieces[0].layers.find((l) => scopeOf(l) === 'master' && l.type === 'text') as TextLayer;
  const size = pieces.map((d) => named(d, common.name).size), y = pieces.map((d) => named(d, common.name).y);
  edit(pieces, (d) => {
    Object.assign(named(d, common.name), { color: '#c3242f', size: size[0] * 1.2, y: y[0] + 10, text: 'PROMO NUEVA' });
    named(d, 'Nombre').text = 'KARLA';
  });
  pieces.forEach((d, i) => {
    const l = named(d, common.name), k = size[i] / size[0];
    assert.equal(l.color, '#c3242f');
    assert.equal(l.text, 'PROMO NUEVA');
    assert.ok(Math.abs(l.size - size[i] * 1.2) < 0.1, `${l.size}`);
    assert.ok(Math.abs(l.y - (y[i] + 10 * k)) < 0.2);
  });
  assert.deepEqual(pieces.map((d) => named(d, 'Nombre').text), ['KARLA', 'DIEGO', 'VALENTINA', 'MAXIMILIANO']);
});

test('un color que en otra pieza ya era distinto se respeta', () => {
  const pieces = opened('fiesta-grupo-team').slice(0, 2), fill = (d: Design) => named<ShapeLayer>(d, 'Centro').fill, other = fill(pieces[1]);
  assert.notEqual(fill(pieces[0]), other);
  edit(pieces, (d) => (named<ShapeLayer>(d, 'Centro').fill = '#123456'));
  assert.equal(fill(pieces[1]), other);
});

test('capas que entran, salen y cambian de orden en el máster', () => {
  const pieces = opened('fiesta-grupo-familia');
  const star: ShapeLayer = { ...newShape('star'), id: uid(), name: 'Estrella', w: 20, h: 20, x: 30 };
  edit(pieces, (d) => { setScope(star, 'master'); d.layers.splice(1, 0, star); });
  for (const d of pieces) assert.equal(d.layers.findIndex((l) => l.name === 'Estrella'), 1);
  edit(pieces, (d) => { d.layers.push(d.layers.splice(1, 1)[0]); });
  for (const d of pieces) assert.equal(d.layers.at(-1)!.name, 'Estrella');
  edit(pieces, (d) => { d.layers.pop(); });
  for (const d of pieces) assert.ok(!d.layers.some((l) => l.name === 'Estrella'));
});

test('duplicar una capa del máster da otra del máster; duplicar una propia queda solo aquí', () => {
  const pieces = opened('fiesta-grupo-promo'), counts = pieces.map((d) => d.layers.length);
  const common = pieces[0].layers.find((l) => scopeOf(l) === 'master')!;
  edit(pieces, (d) => { d.layers.push({ ...structuredClone(common), id: uid() }); });
  assert.deepEqual(pieces.map((d) => d.layers.length), counts.map((n) => n + 1));
  for (const d of pieces) { const links = d.layers.flatMap((l) => l.link ?? []); assert.equal(new Set(links).size, links.length); }
  edit(pieces, (d) => { d.layers.push({ ...structuredClone(named(d, 'Nombre')), id: uid() }); });
  assert.deepEqual(pieces.map((d) => d.layers.length), counts.map((n, i) => n + (i ? 1 : 2)));
});

test('pasar una capa de propia a común y al revés', () => {
  const pieces = opened('fiesta-grupo-promo');
  edit(pieces, (d) => setScope(named(d, 'Número'), 'master'));
  assert.equal(new Set(pieces.map((d) => named(d, 'Número').text)).size, 1);
  edit(pieces, (d) => setScope(named(d, 'Número'), 'own'));
  for (const d of pieces) assert.equal(scopeOf(named(d, 'Número')), 'own');
  edit(pieces, (d) => (named(d, 'Número').text = '99'));
  assert.equal(pieces.filter((d) => named(d, 'Número').text === '99').length, 1);
});

test('la misma letra en todas conserva el nombre de cada uno', () => {
  const pieces = opened('fiesta-grupo-promo'), who = pieces.map((d) => named(d, 'Nombre').text);
  Object.assign(named(pieces[0], 'Nombre'), { font: 'Anton', color: '#c3242f' });
  matchLook(pieces[0], named(pieces[0], 'Nombre'), pieces.slice(1));
  assert.deepEqual(pieces.map((d) => named(d, 'Nombre').text), who);
  for (const d of pieces) assert.equal(named(d, 'Nombre').color, '#c3242f');
});

test('cambiar de medida o poner otra plantilla en una pieza no toca a las demás', () => {
  const pieces = opened('fiesta-grupo-promo'), rest = JSON.stringify(pieces.slice(1));
  edit(pieces, (d) => { d.shape = 'polo:n8:espalda'; d.layers.forEach((l) => (l.x += 9)); });
  edit(pieces, (d) => { d.layers = [{ ...newShape('star'), id: uid() }]; });
  assert.equal(JSON.stringify(pieces.slice(1)), rest);
});

test('en un set, la foto y el nombre van a todos los productos; en una pareja cada foto es de uno', () => {
  const pair = opened('amor-sv-par-lugar'), hole = (d: Design) => d.layers.find((l) => l.type === 'image') as ImageLayer;
  edit(pair, (d) => (hole(d).photo = 'ella'));
  assert.equal(hole(pair[1]).photo, '');
  const set = opened('amor-boda-set-fotos').slice(1);
  edit(set, (d) => (hole(d).photo = 'boda'));
  assert.equal(hole(set[1]).photo, 'boda');
});

test('otra persona: misma pieza con su nombre, sin la foto de la anterior', () => {
  const pieces = opened('fiesta-grupo-promo');
  const more = another(pieces[0], 4, 'Karla');
  assert.equal(nameLayer(more)!.type === 'text' && (nameLayer(more) as TextLayer).text, 'KARLA');
  assert.equal(more.project!.id, pieces[0].project!.id);
  assert.ok(more.layers.every((l) => !pieces[0].layers.some((x) => x.id === l.id)));
});

test('las piezas de cada pareja y grupo quedan unidas, y las de un grupo tienen máster', () => {
  for (const p of projects.filter((x) => x.kind !== 'set')) {
    const pieces = opened(p.id);
    assert.ok(pieces.some((d) => d.layers.some((l) => (p.kind === 'familia' ? scopeOf(l) === 'master' : l.link))), p.id);
  }
});
